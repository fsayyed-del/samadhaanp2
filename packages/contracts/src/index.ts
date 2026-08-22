import { z } from 'zod';

// ============================================================================
// Samadhaan Phase 2: Core Contracts and DTOs
// Roles: coordinator ("Prison Coordinator / Peer Volunteer"), spm_me ("SPM / M&E")
// Platform Governance: administrator, reporting_viewer
// ============================================================================

export const UserRoleSchema = z.enum([
  'coordinator',
  'spm_me',
  'administrator',
  'reporting_viewer',
]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const UserScopeAssignmentSchema = z.object({
  stateCode: z.string(),
  districtCode: z.string().optional(),
  closedSettingId: z.string().uuid().optional(),
});
export type UserScopeAssignment = z.infer<typeof UserScopeAssignmentSchema>;

export const UserSessionSchema = z.object({
  id: z.string().uuid(),
  entraSubject: z.string(),
  email: z.string().email(),
  displayName: z.string(),
  role: UserRoleSchema,
  scopes: z.array(UserScopeAssignmentSchema),
  isActive: z.boolean().default(true),
});
export type UserSession = z.infer<typeof UserSessionSchema>;

// ============================================================================
// Health and Reachability Contracts
// ============================================================================

export const HealthStatusSchema = z.object({
  status: z.enum(['ok', 'degraded', 'unhealthy']),
  timestamp: z.string().datetime(),
  version: z.string(),
  uptime: z.number(),
  database: z.enum(['connected', 'disconnected', 'degraded']),
  outboxQueueSize: z.number().optional(),
  details: z.record(z.any()).optional(),
});
export type HealthStatus = z.infer<typeof HealthStatusSchema>;

export const SyncHealthResponseSchema = z.object({
  status: z.literal('ok'),
  reachable: z.literal(true),
  serverTime: z.string().datetime(),
  minClientVersion: z.string().optional(),
  activeFormVersion: z.string().default('12'),
});
export type SyncHealthResponse = z.infer<typeof SyncHealthResponseSchema>;

// ============================================================================
// Master Lookup & Facility Contracts
// ============================================================================

export const ClosedSettingItemSchema = z.object({
  id: z.string().uuid(),
  stateCode: z.string(),
  districtCode: z.string(),
  name: z.string(),
  facilityCode: z.string(), // CJ, DJ, SJ, etc.
  facilityType: z.string(), // prison, jh_cci, ddrc
  active: z.boolean().default(true),
});
export type ClosedSettingItem = z.infer<typeof ClosedSettingItemSchema>;

export const LookupDatasetResponseSchema = z.object({
  datasetId: z.string().optional(),
  version: z.string(),
  publishedAt: z.string().datetime(),
  states: z.array(z.object({ id: z.string(), name: z.string() })),
  districts: z.array(z.object({ id: z.string(), name: z.string(), stateId: z.string() })),
  closedSettings: z.array(ClosedSettingItemSchema).optional(),
  artCentres: z.array(z.any()).optional(),
});
export type LookupDatasetResponse = z.infer<typeof LookupDatasetResponseSchema>;

// ============================================================================
// Screening Session Contracts
// ============================================================================

export const CreateScreeningSessionRequestSchema = z.object({
  sessionDate: z.string(),
  stateCode: z.string().min(1),
  districtCode: z.string().min(1),
  closedSettingId: z.string().uuid(),
  coordinatorName: z.string().min(1),
  deviceInfo: z.record(z.any()).optional(),
  roomSetup: z.string().optional(),
});
export type CreateScreeningSessionRequest = z.infer<typeof CreateScreeningSessionRequestSchema>;

export const ScreeningSessionResponseSchema = z.object({
  id: z.string().uuid(),
  sessionDate: z.string(),
  stateCode: z.string(),
  districtCode: z.string(),
  closedSettingId: z.string().uuid(),
  facilityName: z.string().optional(),
  coordinatorName: z.string(),
  status: z.enum(['active', 'closed']),
  totalScreenedCount: z.number().default(0),
  symptomaticCount: z.number().default(0),
  xraySuspectedCount: z.number().default(0),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type ScreeningSessionResponse = z.infer<typeof ScreeningSessionResponseSchema>;

// ============================================================================
// Phase 1 Case Submission Contracts (Strictly Validated, Zero Unknown Fields)
// ============================================================================

export const Phase1ScreeningPayloadSchema = z.object({
  // Consent
  consent_obtained: z.enum(['yes', 'no']),

  // Screening Details
  Serial_Number: z.number().int().positive(),
  staff_name: z.string().min(1),
  screening_state: z.string().min(1),
  screening_district: z.string().min(1),
  screening_district_other: z.string().optional(),
  facility_code: z.string().min(1),
  facility_type: z.string().min(1),
  screening_date: z.string(),
  unique_id: z.string().min(1),

  // Inmate Identity
  inmate_name: z.string().min(1),
  inmate_type: z.string().min(1),
  inmate_type_other: z.string().optional(),
  father_husband_name: z.string().min(1),

  // Demographics
  date_of_birth: z.string().optional().nullable(),
  age: z.number().int().min(0).max(120),
  sex: z.enum(['male', 'female', 'tg']),
  contact_number: z.string().optional().nullable(),
  contact_skip_reason: z.string().optional().nullable(),

  // Address
  address_block_house: z.string().optional().nullable(),
  address_street: z.string().optional().nullable(),
  address_city: z.string().min(1),
  address_country: z.string().min(1),
  address_state: z.string().optional().nullable(),
  address_district: z.string().optional().nullable(),
  address_district_other: z.string().optional().nullable(),
  address_state_foreign: z.string().optional().nullable(),
  address_district_foreign: z.string().optional().nullable(),
  address_pin_code: z.string().optional().nullable(),

  // TB Screening
  xray_result: z.enum(['Suspected_TB_CASE', 'NORMAL']),
  symptoms_10s: z.array(z.string()),
  tb_past_history: z.enum(['yes', 'no']),

  // HIV Status
  hiv_status: z.enum(['positive', 'negative', 'unknown']),
  art_status_at_referral: z.string().optional().nullable(),
  art_number: z.string().optional().nullable(),
  remarks: z.string().optional().nullable(),

  // Optional attached X-ray / analysis metadata
  xray_metadata: z.object({
    device_model: z.string().optional(),
    image_quality: z.string().optional(),
    attachment_ref: z.string().optional(),
    ai_status: z.string().optional(),
  }).optional(),
}).strict();
export type Phase1ScreeningPayload = z.infer<typeof Phase1ScreeningPayloadSchema>;

export const CreateCaseRequestSchema = z.object({
  caseId: z.string().uuid(),
  screeningSessionId: z.string().uuid().optional(),
  idempotencyKey: z.string().min(1),
  formVersion: z.string().default('12'),
  payload: Phase1ScreeningPayloadSchema,
  clientSubmittedAt: z.string().datetime(),
  deviceMetadata: z.object({
    userAgent: z.string().optional(),
    platform: z.string().optional(),
    appVersion: z.string().optional(),
  }).strict().optional(),
}).strict();
export type CreateCaseRequest = z.infer<typeof CreateCaseRequestSchema>;

// ============================================================================
// Phase 2 Follow-up Contracts (Strictly SPM/M&E Role)
// ============================================================================

export const UpdateFollowupRequestSchema = z.object({
  caseId: z.string().uuid(),
  idempotencyKey: z.string().min(1),
  recordVersion: z.number().int().positive(),
  editReason: z.string().min(3, 'Edit reason must be at least 3 characters.'),

  // Follow-up Fields
  referral_date: z.string().optional().nullable(),
  referred_facility: z.string().optional().nullable(),
  other_facility_name: z.string().optional().nullable(),
  sputum_sample_id: z.string().optional().nullable(),
  sputum_collection_date: z.string().optional().nullable(),
  test_type: z.string().optional().nullable(),
  test_result: z.string().optional().nullable(),
  test_result_date: z.string().optional().nullable(),
  tb_diagnosed: z.enum(['yes', 'no', 'unknown']).optional().nullable(),
  tb_diagnosis_date: z.string().optional().nullable(),
  tb_type: z.string().optional().nullable(),
  att_start_date: z.string().optional().nullable(),
  treatment_regimen: z.string().optional().nullable(),
  att_completion_date: z.string().optional().nullable(),
  nikshay_abha_id: z.string().optional().nullable(),
  nikshay_registration_date: z.string().optional().nullable(),
  outcome_status: z.string().optional().nullable(),
  outcome_date: z.string().optional().nullable(),
  outcome_details: z.string().optional().nullable(),
}).strict();
export type UpdateFollowupRequest = z.infer<typeof UpdateFollowupRequestSchema>;

// ============================================================================
// Case Response & Detail DTOs
// ============================================================================

export const CaseSummaryResponseSchema = z.object({
  caseId: z.string().uuid(),
  uniqueId: z.string(),
  serialNumber: z.number(),
  inmateName: z.string(),
  fatherHusbandName: z.string().optional(),
  age: z.number(),
  sex: z.string(),
  stateCode: z.string(),
  districtCode: z.string(),
  facilityCode: z.string(),
  screeningDate: z.string(),
  xrayResult: z.string(),
  symptomsCount: z.number(),
  hivStatus: z.string(),
  followupRequired: z.boolean(),
  lifecycleStatus: z.string(),
  currentPhase: z.string(),
  recordVersion: z.number(),
  tbDiagnosed: z.string().optional().nullable(),
  attStartDate: z.string().optional().nullable(),
  outcomeStatus: z.string().optional().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type CaseSummaryResponse = z.infer<typeof CaseSummaryResponseSchema>;

export const CaseDetailResponseSchema = z.object({
  case: CaseSummaryResponseSchema,
  phase1: Phase1ScreeningPayloadSchema,
  phase2: z.record(z.any()).optional().nullable(),
  xrayStudy: z.object({
    id: z.string().uuid(),
    imageQuality: z.string().optional(),
    capturedAt: z.string().datetime().optional(),
    aiResult: z.string().optional(),
    reviewStatus: z.string().optional(),
    attachments: z.array(z.object({
      id: z.string().uuid(),
      fileType: z.string(),
      fileName: z.string().optional(),
      fileSizeBytes: z.number(),
      uploadStatus: z.string(),
    })),
  }).optional().nullable(),
  revisions: z.array(z.object({
    revisionNumber: z.number(),
    source: z.string(),
    actorName: z.string().optional(),
    editReason: z.string().optional(),
    changedFields: z.record(z.any()),
    createdAt: z.string().datetime(),
  })),
});
export type CaseDetailResponse = z.infer<typeof CaseDetailResponseSchema>;

// ============================================================================
// Sheet Import & Conflict Contracts
// ============================================================================

export const SheetImportBatchRequestSchema = z.object({
  stateCode: z.string().min(1),
  sourceSheetId: z.string().min(1),
  rawRows: z.array(z.record(z.any())).min(1).max(500),
});
export type SheetImportBatchRequest = z.infer<typeof SheetImportBatchRequestSchema>;

export const ApproveSheetImportRequestSchema = z.object({
  batchId: z.string().uuid(),
  acceptedRowIndices: z.array(z.number().int().min(0)),
});
export type ApproveSheetImportRequest = z.infer<typeof ApproveSheetImportRequestSchema>;

export const ConflictResolutionRequestSchema = z.object({
  caseId: z.string().uuid(),
  targetField: z.string(),
  chosenValue: z.any(),
  resolutionReason: z.string().min(3),
  sourceRecordVersion: z.number().int(),
});
export type ConflictResolutionRequest = z.infer<typeof ConflictResolutionRequestSchema>;

// ============================================================================
// Attachment Intent Contracts
// ============================================================================

export const AttachmentUploadIntentRequestSchema = z.object({
  caseId: z.string().uuid(),
  fileType: z.enum(['DICOM', 'PDF']),
  mimeType: z.string(),
  fileSizeBytes: z.number().int().positive().max(100 * 1024 * 1024), // 100MB max
  sha256Hash: z.string().length(64),
});
export type AttachmentUploadIntentRequest = z.infer<typeof AttachmentUploadIntentRequestSchema>;

export const AttachmentUploadIntentResponseSchema = z.object({
  attachmentId: z.string().uuid(),
  uploadUrl: z.string().url(),
  storageKey: z.string(),
  expiresAt: z.string().datetime(),
});
export type AttachmentUploadIntentResponse = z.infer<typeof AttachmentUploadIntentResponseSchema>;

// ============================================================================
// Standard Error Response Contract
// ============================================================================

export const ApiErrorResponseSchema = z.object({
  statusCode: z.number(),
  error: z.string(),
  code: z.string(), // Error taxonomy code from Performance Playbook
  message: z.string(),
  validationErrors: z.record(z.array(z.string())).optional(),
  conflictDetails: z.record(z.any()).optional(),
  requestId: z.string().optional(),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;

// Backward-compatible aliases for legacy v1 endpoint adapters
export type CreateSubmissionRequest = any;
export type ArtCentreLookupItem = any;
