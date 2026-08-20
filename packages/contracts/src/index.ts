import { z } from 'zod';

// ============================================================================
// Health and Reachability Contracts
// ============================================================================

export const HealthStatusSchema = z.object({
  status: z.enum(['ok', 'degraded', 'unhealthy']),
  timestamp: z.string().datetime(),
  version: z.string(),
  uptime: z.number(),
  details: z.record(z.any()).optional(),
});
export type HealthStatus = z.infer<typeof HealthStatusSchema>;

export const SyncHealthResponseSchema = z.object({
  status: z.literal('ok'),
  reachable: z.literal(true),
  serverTime: z.string().datetime(),
  minClientVersion: z.string().optional(),
  currentFormVersions: z.record(z.string()).optional(),
  currentLookupVersions: z.record(z.string()).optional(),
});
export type SyncHealthResponse = z.infer<typeof SyncHealthResponseSchema>;

// ============================================================================
// Lookup Contracts & Master Fixtures
// ============================================================================

export const ArtCentreLookupItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string().optional(),
  stateId: z.string(),
  stateName: z.string(),
  districtId: z.string(),
  districtName: z.string(),
  facilityType: z.string().optional(),
  active: z.boolean().default(true),
});
export type ArtCentreLookupItem = z.infer<typeof ArtCentreLookupItemSchema>;

export const LookupDatasetResponseSchema = z.object({
  datasetId: z.string(),
  version: z.string(),
  publishedAt: z.string().datetime(),
  states: z.array(z.object({ id: z.string(), name: z.string() })),
  districts: z.array(z.object({ id: z.string(), name: z.string(), stateId: z.string() })),
  artCentres: z.array(ArtCentreLookupItemSchema),
});
export type LookupDatasetResponse = z.infer<typeof LookupDatasetResponseSchema>;

export { DefaultLookupDataset } from './fixtures';

// ============================================================================
// Submission Contracts (Strictly Validated, Zero Unknown Fields)
// ============================================================================

export const SubmissionAnswerValueSchema = z.union([
  z.string(),
  z.array(z.string()),
  z.record(z.string()),
]);

export const CreateSubmissionRequestSchema = z
  .object({
    submissionId: z.string().uuid(),
    idempotencyKey: z.string().min(1),
    formId: z.string().min(1),
    formVersion: z.string().min(1),
    lookupDatasetVersion: z.string().min(1),
    answers: z.record(SubmissionAnswerValueSchema),
    otherSpecifyValues: z.record(z.string()).optional(),
    clientSubmittedAt: z.string().datetime(),
    revisionNumber: z.number().int().positive().optional().default(1),
    editReason: z.string().optional(),
    deviceMetadata: z
      .object({
        userAgent: z.string().optional(),
        platform: z.string().optional(),
        appVersion: z.string().optional(),
      })
      .strict()
      .optional(),
  })
  .strict();
export type CreateSubmissionRequest = z.infer<typeof CreateSubmissionRequestSchema>;

export const AmendSubmissionRequestSchema = z
  .object({
    submissionId: z.string().uuid(),
    idempotencyKey: z.string().min(1),
    revisionNumber: z.number().int().min(2),
    editReason: z.string().min(3, 'A reason for editing (at least 3 characters) is required.'),
    answers: z.record(SubmissionAnswerValueSchema),
    otherSpecifyValues: z.record(z.string()).optional(),
    clientEditedAt: z.string().datetime(),
    deviceMetadata: z
      .object({
        userAgent: z.string().optional(),
        platform: z.string().optional(),
        appVersion: z.string().optional(),
      })
      .strict()
      .optional(),
  })
  .strict();
export type AmendSubmissionRequest = z.infer<typeof AmendSubmissionRequestSchema>;

export const SubmissionResponseSchema = z.object({
  submissionId: z.string().uuid(),
  idempotencyKey: z.string().min(1),
  status: z.enum(['accepted', 'duplicate', 'amended']),
  canonicalAcceptedAt: z.string().datetime(),
  revisionNumber: z.number().int().positive().optional().default(1),
  exportStatus: z.enum(['pending', 'processing', 'exported', 'failed']),
  message: z.string(),
});
export type SubmissionResponse = z.infer<typeof SubmissionResponseSchema>;

export const SubmissionDetailResponseSchema = z.object({
  submissionId: z.string().uuid(),
  formId: z.string(),
  formVersion: z.string(),
  lookupDatasetVersion: z.string(),
  answers: z.record(SubmissionAnswerValueSchema),
  otherSpecifyValues: z.record(z.string()).optional(),
  submittedBy: z.string(),
  clientSubmittedAt: z.string().datetime(),
  serverAcceptedAt: z.string().datetime(),
  revisionNumber: z.number().int().positive().optional().default(1),
  lastEditedAt: z.string().datetime().nullable().optional(),
  lastEditReason: z.string().nullable().optional(),
  exportStatus: z.enum(['pending', 'processing', 'exported', 'failed']),
  exportAttempts: z.number(),
  lastExportError: z.string().nullable().optional(),
});
export type SubmissionDetailResponse = z.infer<typeof SubmissionDetailResponseSchema>;

// ============================================================================
// Export Outbox & Monitoring Contracts
// ============================================================================

export const ExportJobSchema = z.object({
  jobId: z.string().uuid(),
  submissionId: z.string().uuid(),
  status: z.enum(['pending', 'processing', 'completed', 'failed_retryable', 'dead_letter']),
  attempts: z.number(),
  maxAttempts: z.number(),
  lastAttemptAt: z.string().datetime().nullable(),
  nextRetryAt: z.string().datetime().nullable(),
  errorMessage: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type ExportJob = z.infer<typeof ExportJobSchema>;

export const RetryExportResponseSchema = z.object({
  jobId: z.string().uuid(),
  status: z.literal('pending'),
  requeuedAt: z.string().datetime(),
});
export type RetryExportResponse = z.infer<typeof RetryExportResponseSchema>;

// ============================================================================
// Admin Contracts
// ============================================================================

export const PublishFormRequestSchema = z.object({
  formId: z.string(),
  version: z.string(),
  definition: z.record(z.any()),
});
export type PublishFormRequest = z.infer<typeof PublishFormRequestSchema>;

export const PublishLookupRequestSchema = z.object({
  datasetId: z.string(),
  version: z.string(),
  data: LookupDatasetResponseSchema,
});
export type PublishLookupRequest = z.infer<typeof PublishLookupRequestSchema>;

export const ApiErrorResponseSchema = z.object({
  statusCode: z.number(),
  error: z.string(),
  message: z.string(),
  code: z.string().optional(),
  validationErrors: z.record(z.array(z.string())).optional(),
  requestId: z.string().optional(),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;
