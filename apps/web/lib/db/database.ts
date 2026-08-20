import Dexie, { type Table } from 'dexie';
import type { DraftRecord, SubmissionQueueItem } from '@aff/form-schema';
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
  }
}

// Singleton database instance
export const db = new AllianceFieldFormsDB();
