import { db } from '../db/database';
import { generateUUID } from '../sync/uuid';
import type { DraftRecord } from '@aff/form-schema';

export class DraftService {
  /**
   * Create a new draft bound to an immutable form version and lookup version.
   */
  static async createDraft(
    formId = 'art-centre-mental-health',
    formVersion = '1.1.0',
    lookupDatasetVersion = '2026.1.0',
  ): Promise<DraftRecord> {
    const localId = generateUUID();
    const now = new Date().toISOString();

    const draft: DraftRecord = {
      localId,
      formId,
      formVersion,
      lookupDatasetVersion,
      answers: {},
      otherSpecifyValues: {},
      currentSectionIndex: 0,
      completedSectionIds: [],
      createdAt: now,
      updatedAt: now,
    };

    await db.drafts.put(draft);
    return draft;
  }

  /**
   * Get draft by localId.
   */
  static async getDraft(localId: string): Promise<DraftRecord | undefined> {
    return db.drafts.get(localId);
  }

  /**
   * Autosave draft edits with updated timestamp.
   */
  static async saveDraft(draft: DraftRecord): Promise<void> {
    draft.updatedAt = new Date().toISOString();
    await db.drafts.put(draft);
  }

  /**
   * List all drafts sorted by last modified date descending.
   */
  static async listDrafts(): Promise<DraftRecord[]> {
    return db.drafts.orderBy('updatedAt').reverse().toArray();
  }

  /**
   * Delete draft safely from local device.
   */
  static async deleteDraft(localId: string): Promise<void> {
    await db.drafts.delete(localId);
  }
}
