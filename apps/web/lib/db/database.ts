import Dexie, { type Table } from 'dexie';
import type { DraftRecord, SubmissionQueueItem, SubmissionRevisionRecord } from '@aff/form-schema';
import type {
  FormDefinitionRecord,
  LookupDatasetRecord,
  SyncEventRecord,
  SettingRecord,
} from './tables';

export class AllianceFieldFormsDB extends Dexie {
  formDefinitions!: Table<FormDefinitionRecord, string>;
  lookupDatasets!: Table<LookupDatasetRecord, string>;
  drafts!: Table<DraftRecord, string>;
  submissionQueue!: Table<SubmissionQueueItem, string>;
  submissionRevisions!: Table<SubmissionRevisionRecord, number>;
  syncEvents!: Table<SyncEventRecord, number>;
  settings!: Table<SettingRecord, string>;

  constructor() {
    super('AllianceFieldFormsDB', {
      indexedDB: typeof indexedDB !== 'undefined' ? indexedDB : (globalThis as any).indexedDB,
      IDBKeyRange: typeof IDBKeyRange !== 'undefined' ? IDBKeyRange : (globalThis as any).IDBKeyRange,
    });

    // Schema version 1
    this.version(1).stores({
      formDefinitions: 'id, formId, version, status, downloadedAt',
      lookupDatasets: 'id, datasetId, version, publishedAt, downloadedAt',
      drafts: 'localId, formId, formVersion, createdAt, updatedAt',
      submissionQueue:
        'localId, submissionId, idempotencyKey, formId, formVersion, status, retryCount, createdAt, updatedAt',
      syncEvents: '++id, occurredAt, type, status, submissionId',
      settings: 'key, updatedAt',
    });

    // Schema version 2 - Adds submission revisions tracking
    this.version(2).stores({
      submissionQueue:
        'localId, submissionId, idempotencyKey, formId, formVersion, status, revisionNumber, retryCount, createdAt, updatedAt',
      submissionRevisions: '++id, submissionId, revisionNumber, createdAt',
    });
  }
}

// Singleton database instance
export const db = new AllianceFieldFormsDB();
