// ============================================================================
// Samadhaan Phase 2: Role Catalogue and Field-Level Permission Registry
// Enforces strict separation between Coordinator and SPM/M&E operations.
// ============================================================================

export type UserRole = 'coordinator' | 'spm_me' | 'administrator' | 'reporting_viewer';

export interface RoleMetadata {
  id: UserRole;
  label: string;
  description: string;
  isFieldOperational: boolean;
}

export const ROLE_CATALOGUE: Record<UserRole, RoleMetadata> = {
  coordinator: {
    id: 'coordinator',
    label: 'Prison Coordinator / Peer Volunteer',
    description: 'Field screening data entry, session registration, inmate details, symptoms, X-ray result.',
    isFieldOperational: true,
  },
  spm_me: {
    id: 'spm_me',
    label: 'SPM / M&E',
    description: 'Follow-up tracking, referral, sputum testing, diagnosis, treatment, outcomes, Sheet import approval, conflict resolution.',
    isFieldOperational: true,
  },
  administrator: {
    id: 'administrator',
    label: 'National Administrator',
    description: 'System governance, user/scope configuration, schema management, full audit access.',
    isFieldOperational: false,
  },
  reporting_viewer: {
    id: 'reporting_viewer',
    label: 'Reporting Viewer (Read-Only)',
    description: 'Access to approved, scope-filtered aggregate and reporting views.',
    isFieldOperational: false,
  },
};

/**
 * Field-level write permission mapping.
 * Fields not listed default to administrator-only.
 */
export const FIELD_WRITE_PERMISSIONS: Record<string, UserRole[]> = {
  // Session and Screening Fields (Phase 1)
  consent_obtained: ['coordinator', 'administrator'],
  Serial_Number: ['coordinator', 'administrator'],
  staff_name: ['coordinator', 'administrator'],
  screening_state: ['coordinator', 'administrator'],
  screening_district: ['coordinator', 'administrator'],
  screening_district_other: ['coordinator', 'administrator'],
  facility_code: ['coordinator', 'administrator'],
  facility_type: ['coordinator', 'administrator'],
  screening_date: ['coordinator', 'administrator'],
  unique_id: ['coordinator', 'administrator'], // Auto-calculated during session/case creation
  
  // Inmate Identity & Demographics
  inmate_name: ['coordinator', 'administrator'],
  inmate_type: ['coordinator', 'administrator'],
  inmate_type_other: ['coordinator', 'administrator'],
  father_husband_name: ['coordinator', 'administrator'],
  date_of_birth: ['coordinator', 'administrator'],
  age: ['coordinator', 'administrator'],
  sex: ['coordinator', 'administrator'],
  contact_number: ['coordinator', 'administrator'],
  contact_skip_reason: ['coordinator', 'administrator'],
  
  // Address
  address_block_house: ['coordinator', 'administrator'],
  address_street: ['coordinator', 'administrator'],
  address_city: ['coordinator', 'administrator'],
  address_country: ['coordinator', 'administrator'],
  address_state: ['coordinator', 'administrator'],
  address_district: ['coordinator', 'administrator'],
  address_district_other: ['coordinator', 'administrator'],
  address_state_foreign: ['coordinator', 'administrator'],
  address_district_foreign: ['coordinator', 'administrator'],
  address_pin_code: ['coordinator', 'administrator'],
  
  // Symptoms & X-ray Screening
  xray_result: ['coordinator', 'administrator'],
  symptoms_10s: ['coordinator', 'administrator'],
  tb_past_history: ['coordinator', 'administrator'],
  
  // HIV Status
  hiv_status: ['coordinator', 'administrator'],
  art_status_at_referral: ['coordinator', 'administrator'],
  art_number: ['coordinator', 'administrator'],
  remarks: ['coordinator', 'spm_me', 'administrator'],
  
  // Phase 2 Follow-up Fields (Strictly SPM / M&E & Admin)
  referral_date: ['spm_me', 'administrator'],
  referred_facility: ['spm_me', 'administrator'],
  other_facility_name: ['spm_me', 'administrator'],
  sputum_sample_id: ['spm_me', 'administrator'],
  sputum_collection_date: ['spm_me', 'administrator'],
  test_type: ['spm_me', 'administrator'],
  test_result: ['spm_me', 'administrator'],
  test_result_date: ['spm_me', 'administrator'],
  tb_diagnosed: ['spm_me', 'administrator'],
  tb_diagnosis_date: ['spm_me', 'administrator'],
  tb_type: ['spm_me', 'administrator'],
  att_start_date: ['spm_me', 'administrator'],
  treatment_regimen: ['spm_me', 'administrator'],
  att_completion_date: ['spm_me', 'administrator'],
  nikshay_abha_id: ['spm_me', 'administrator'],
  nikshay_registration_date: ['spm_me', 'administrator'],
  outcome_status: ['spm_me', 'administrator'],
  outcome_date: ['spm_me', 'administrator'],
  outcome_details: ['spm_me', 'administrator'],
};

/**
 * Check whether a given role is allowed to write a field.
 */
export function canRoleWriteField(role: UserRole, fieldName: string): boolean {
  const allowedRoles = FIELD_WRITE_PERMISSIONS[fieldName];
  if (!allowedRoles) return role === 'administrator';
  return allowedRoles.includes(role);
}

/**
 * Filter an input payload to only the fields permitted for the given role.
 * Throws an error or returns stripped payload for strict validation.
 */
export function validatePayloadRolePermissions(
  role: UserRole,
  payload: Record<string, unknown>,
  operation: 'phase1_screening' | 'phase2_followup' | 'sheet_import'
): { valid: boolean; unauthorizedFields: string[] } {
  if (role === 'administrator') return { valid: true, unauthorizedFields: [] };

  const unauthorizedFields: string[] = [];
  for (const fieldName of Object.keys(payload)) {
    if (!canRoleWriteField(role, fieldName)) {
      unauthorizedFields.push(fieldName);
    }
  }

  // Operation level check
  if (role === 'coordinator' && operation === 'phase2_followup') {
    unauthorizedFields.push('__phase2_workspace_access');
  }
  if (role === 'coordinator' && operation === 'sheet_import') {
    unauthorizedFields.push('__sheet_import_approval');
  }

  return {
    valid: unauthorizedFields.length === 0,
    unauthorizedFields,
  };
}
