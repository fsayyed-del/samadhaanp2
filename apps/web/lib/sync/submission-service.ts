import { db } from '../db/database';
import { generateUUID } from './uuid';
import { validateForm } from '@aff/form-schema';
import type {
  DraftRecord,
  FormDefinition,
  SubmissionQueueItem,
  SubmissionRevisionRecord,
} from '@aff/form-schema';

export interface QueueSubmissionResult {
  success: boolean;
  item?: SubmissionQueueItem;
  errors?: Map<string, string[]>;
}

export class SubmissionService {
  /**
   * Validate draft and queue as an immutable local submission in outbox.
   */
  static async queueDraftForSubmission(
    draft: DraftRecord,
    formDef: FormDefinition,
    userId = 'enumerator',
  ): Promise<QueueSubmissionResult> {
    // 1. Run full client validation
    const errors = validateForm(formDef.sections, draft.answers, draft.otherSpecifyValues);
    if (errors.size > 0) {
      return { success: false, errors };
    }

    // 2. Allocate UUIDs
    const submissionId = generateUUID();
    const idempotencyKey = generateUUID();
    const now = new Date().toISOString();

    const queueItem: SubmissionQueueItem = {
      localId: draft.localId,
      submissionId,
      idempotencyKey,
      formId: draft.formId,
      formVersion: draft.formVersion,
      lookupDatasetVersion: draft.lookupDatasetVersion,
      payload: { ...draft.answers },
      otherSpecifyValues: draft.otherSpecifyValues ? { ...draft.otherSpecifyValues } : {},
      status: 'ready_to_sync',
      revisionNumber: 1,
      editedBy: userId,
      createdAt: now,
      updatedAt: now,
      retryCount: 0,
    };

    // 3. Atomically persist to outbox and remove draft
    await db.transaction('rw', [db.submissionQueue, db.submissionRevisions, db.drafts, db.syncEvents], async () => {
      await db.submissionQueue.put(queueItem);
      await db.submissionRevisions.add({
        submissionId,
        revisionNumber: 1,
        payload: { ...draft.answers },
        otherSpecifyValues: draft.otherSpecifyValues ? { ...draft.otherSpecifyValues } : {},
        editReason: 'Initial submission',
        editedBy: userId,
        createdAt: now,
      });
      await db.drafts.delete(draft.localId);
      await db.syncEvents.add({
        occurredAt: now,
        type: 'submission_attempt',
        submissionId,
        status: 'ready_to_sync',
        message: 'Survey completed locally and queued for synchronization',
      });
    });

    return { success: true, item: queueItem };
  }

  /**
   * Save an amendment/edit to an existing submission.
   * Keeps submissionId stable, increments revisionNumber, saves revision snapshot, and queues for sync.
   */
  static async queueAmendmentForSubmission(
    originalSubmissionId: string,
    updatedDraft: DraftRecord,
    formDef: FormDefinition,
    editReason: string,
    editedBy = 'enumerator',
  ): Promise<QueueSubmissionResult> {
    // 1. Run full client validation
    const errors = validateForm(formDef.sections, updatedDraft.answers, updatedDraft.otherSpecifyValues);
    if (errors.size > 0) {
      return { success: false, errors };
    }

    if (!editReason || editReason.trim().length < 3) {
      const reasonErrors = new Map<string, string[]>();
      reasonErrors.set('editReason', ['Reason for edit is required (at least 3 characters).']);
      return { success: false, errors: reasonErrors };
    }

    // 2. Fetch existing queue item
    const existing = await this.getQueueItem(originalSubmissionId);
    if (!existing) {
      throw new Error(`Original submission "${originalSubmissionId}" not found in local database.`);
    }

    const newRevisionNumber = (existing.revisionNumber || 1) + 1;
    const revisionIdempotencyKey = `${originalSubmissionId}-rev-${newRevisionNumber}-${Date.now()}`;
    const now = new Date().toISOString();

    // 3. Create revision snapshot record
    const revisionSnapshot: SubmissionRevisionRecord = {
      submissionId: originalSubmissionId,
      revisionNumber: newRevisionNumber,
      payload: { ...updatedDraft.answers },
      otherSpecifyValues: updatedDraft.otherSpecifyValues ? { ...updatedDraft.otherSpecifyValues } : {},
      editReason: editReason.trim(),
      editedBy,
      createdAt: now,
    };

    // 4. Update the existing submission queue item (preserves submissionId and localId)
    const updatedQueueItem: SubmissionQueueItem = {
      ...existing,
      idempotencyKey: revisionIdempotencyKey,
      payload: { ...updatedDraft.answers },
      otherSpecifyValues: updatedDraft.otherSpecifyValues ? { ...updatedDraft.otherSpecifyValues } : {},
      status: 'ready_to_sync',
      revisionNumber: newRevisionNumber,
      editReason: editReason.trim(),
      lastEditedAt: now,
      editedBy,
      updatedAt: now,
      retryCount: 0,
      lastErrorCode: undefined,
      lastSafeErrorMessage: undefined,
    };

    await db.transaction('rw', [db.submissionQueue, db.submissionRevisions, db.drafts, db.syncEvents], async () => {
      await db.submissionRevisions.add(revisionSnapshot);
      await db.submissionQueue.put(updatedQueueItem);
      await db.drafts.delete(updatedDraft.localId);
      await db.syncEvents.add({
        occurredAt: now,
        type: 'submission_attempt',
        submissionId: originalSubmissionId,
        status: 'ready_to_sync',
        message: `Submission amended (Revision ${newRevisionNumber}) and queued for sync: ${editReason.trim()}`,
      });
    });

    return { success: true, item: updatedQueueItem };
  }

  /**
   * List all items in outbox queue.
   */
  static async listQueue(): Promise<SubmissionQueueItem[]> {
    return db.submissionQueue.orderBy('createdAt').reverse().toArray();
  }

  /**
   * Get pending submissions awaiting sync.
   */
  static async getPendingSubmissions(): Promise<SubmissionQueueItem[]> {
    return db.submissionQueue
      .where('status')
      .anyOf(['ready_to_sync', 'failed_retryable'])
      .toArray();
  }

  /**
   * Get queue item by localId or submissionId.
   */
  static async getQueueItem(id: string): Promise<SubmissionQueueItem | undefined> {
    const item = await db.submissionQueue.get(id);
    if (item) return item;
    return db.submissionQueue.where('submissionId').equals(id).first();
  }

  /**
   * Get historical revisions for a submission.
   */
  static async getRevisions(submissionId: string): Promise<SubmissionRevisionRecord[]> {
    return db.submissionRevisions.where('submissionId').equals(submissionId).sortBy('revisionNumber');
  }

  /**
   * Update queue item status.
   */
  static async updateStatus(
    localId: string,
    updates: Partial<SubmissionQueueItem>,
  ): Promise<void> {
    const existing = await db.submissionQueue.get(localId);
    if (!existing) return;

    await db.submissionQueue.update(localId, {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  }

  /**
   * Delete queue item.
   */
  static async deleteQueueItem(localId: string): Promise<void> {
    await db.submissionQueue.delete(localId);
  }
}
