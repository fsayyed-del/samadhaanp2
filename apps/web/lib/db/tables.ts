import type { FormDefinition } from '@aff/form-schema';
import type { LookupDatasetResponse } from '@aff/contracts';

export interface FormDefinitionRecord {
  id: string; // "formId:version"
  formId: string;
  version: string;
  title: string;
  status: 'draft' | 'published' | 'archived';
  definition: FormDefinition;
  downloadedAt: string;
}

export interface LookupDatasetRecord {
  id: string; // "datasetId:version"
  datasetId: string;
  version: string;
  publishedAt: string;
  data: LookupDatasetResponse;
  downloadedAt: string;
}

export interface SyncEventRecord {
  id?: number;
  occurredAt: string;
  type: 'reachability_check' | 'submission_attempt' | 'submission_success' | 'submission_failure' | 'manual_sync';
  submissionId?: string;
  status: string;
  message?: string;
  details?: Record<string, unknown>;
}

export interface SettingRecord {
  key: string;
  value: unknown;
  updatedAt: string;
}
