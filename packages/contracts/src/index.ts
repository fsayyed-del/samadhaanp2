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

export const DefaultLookupDataset: LookupDatasetResponse = {
  datasetId: 'art-centres-national',
  version: '2026.1.0',
  publishedAt: '2026-08-20T00:00:00.000Z',
  states: [
    { id: 'state_mh', name: 'Maharashtra' },
    { id: 'state_dl', name: 'Delhi' },
    { id: 'state_ka', name: 'Karnataka' },
    { id: 'state_tn', name: 'Tamil Nadu' },
    { id: 'state_ts', name: 'Telangana' },
    { id: 'state_up', name: 'Uttar Pradesh' },
  ],
  districts: [
    { id: 'dist_mumbai', name: 'Mumbai City', stateId: 'state_mh' },
    { id: 'dist_mumbai_sub', name: 'Mumbai Suburban', stateId: 'state_mh' },
    { id: 'dist_pune', name: 'Pune', stateId: 'state_mh' },
    { id: 'dist_central_delhi', name: 'Central Delhi', stateId: 'state_dl' },
    { id: 'dist_south_delhi', name: 'South Delhi', stateId: 'state_dl' },
    { id: 'dist_bengaluru_urban', name: 'Bengaluru Urban', stateId: 'state_ka' },
    { id: 'dist_chennai', name: 'Chennai', stateId: 'state_tn' },
    { id: 'dist_hyderabad', name: 'Hyderabad', stateId: 'state_ts' },
    { id: 'dist_lucknow', name: 'Lucknow', stateId: 'state_up' },
  ],
  artCentres: [
    {
      id: 'artc_kem_mumbai',
      name: 'KEM Hospital ART Centre, Parel',
      code: 'MH-MUM-01',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai',
      districtName: 'Mumbai City',
      active: true,
    },
    {
      id: 'artc_jj_mumbai',
      name: 'Grant Medical College & Sir JJ Hospital ART Centre, Byculla',
      code: 'MH-MUM-02',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_mumbai',
      districtName: 'Mumbai City',
      active: true,
    },
    {
      id: 'artc_sassoon_pune',
      name: 'BJ Government Medical College & Sassoon General Hospital ART Centre, Pune',
      code: 'MH-PUN-01',
      stateId: 'state_mh',
      stateName: 'Maharashtra',
      districtId: 'dist_pune',
      districtName: 'Pune',
      active: true,
    },
    {
      id: 'artc_aiims_delhi',
      name: 'AIIMS New Delhi ART Centre, Ansari Nagar',
      code: 'DL-CEN-01',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_central_delhi',
      districtName: 'Central Delhi',
      active: true,
    },
    {
      id: 'artc_safdarjung_delhi',
      name: 'VMMC & Safdarjung Hospital ART Centre, New Delhi',
      code: 'DL-SOU-01',
      stateId: 'state_dl',
      stateName: 'Delhi',
      districtId: 'dist_south_delhi',
      districtName: 'South Delhi',
      active: true,
    },
    {
      id: 'artc_bowring_blr',
      name: 'Bowring & Lady Curzon Hospital ART Centre, Bengaluru',
      code: 'KA-BLR-01',
      stateId: 'state_ka',
      stateName: 'Karnataka',
      districtId: 'dist_bengaluru_urban',
      districtName: 'Bengaluru Urban',
      active: true,
    },
    {
      id: 'artc_gh_chennai',
      name: 'Rajiv Gandhi Government General Hospital ART Centre, Chennai',
      code: 'TN-CHE-01',
      stateId: 'state_tn',
      stateName: 'Tamil Nadu',
      districtId: 'dist_chennai',
      districtName: 'Chennai',
      active: true,
    },
    {
      id: 'artc_osmania_hyd',
      name: 'Osmania General Hospital ART Centre, Afzalgunj, Hyderabad',
      code: 'TS-HYD-01',
      stateId: 'state_ts',
      stateName: 'Telangana',
      districtId: 'dist_hyderabad',
      districtName: 'Hyderabad',
      active: true,
    },
    {
      id: 'artc_kgmu_lko',
      name: "King George's Medical University (KGMU) ART Centre, Lucknow",
      code: 'UP-LKO-01',
      stateId: 'state_up',
      stateName: 'Uttar Pradesh',
      districtId: 'dist_lucknow',
      districtName: 'Lucknow',
      active: true,
    },
  ],
};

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
