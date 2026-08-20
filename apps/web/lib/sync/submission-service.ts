import { db } from '../db/database';
import { generateUUID } from './uuid';
import { validateForm } from '@aff/form-schema';
import type { DraftRecord, FormDefinition, SubmissionQueueItem } from '@aff/form-schema';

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
      createdAt: now,
      updatedAt: now,
      retryCount: 0,
    };

    // 3. Atomically persist to outbox and remove draft
    await db.transaction('rw', [db.submissionQueue, db.drafts, db.syncEvents], async () => {
      await db.submissionQueue.put(queueItem);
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
   * Delete queue item (e.g. after retention period expires).
   */
  static async deleteQueueItem(localId: string): Promise<void> {
    await db.submissionQueue.delete(localId);
  }
}
