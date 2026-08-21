/**
 * Authoritative Canonical Google Sheets Export Column Manifest (50 Columns).
 * Single source of truth for Apps Script, Backend Exporter, and Verification Suites.
 */

export interface ExportColumnDefinition {
  index: number;
  key: string;
  header: string;
  source: string;
  type: 'metadata' | 'single' | 'multi' | 'matrix' | 'text';
  section: 'Metadata' | 'Facility Profile' | 'Mental Health Needs' | 'Integration & Services' | 'Recommendations' | 'Audit';
  bg: string;
  width: number;
}

export const COLOR_METADATA = '#E2E8F0';        // Light Slate
export const COLOR_FACILITY = '#DCEBFA';        // Soft Sky Blue
export const COLOR_NEEDS = '#FEF3C7';           // Soft Vanilla Yellow
export const COLOR_INTEGRATION = '#D1FAE5';     // Soft Mint Green
export const COLOR_RECOMMENDATIONS = '#FFEDD5'; // Soft Peach
export const COLOR_AUDIT = '#EDE9FE';           // Soft Lavender

export const CANONICAL_EXPORT_MANIFEST: ExportColumnDefinition[] = [
  // 1-8: Metadata
  { index: 1, key: 'submission_id', header: 'Submission ID', source: 'submissionId', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 160 },
  { index: 2, key: 'revision_number', header: 'Revision Number', source: 'revisionNumber', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 90 },
  { index: 3, key: 'server_status', header: 'Server Status', source: 'serverStatus', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 100 },
  { index: 4, key: 'sheets_export_status', header: 'Sheets Export Status', source: 'sheetsStatus', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 110 },
  { index: 5, key: 'form_id', header: 'Form ID', source: 'formId', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 120 },
  { index: 6, key: 'form_version', header: 'Form Version', source: 'formVersion', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 90 },
  { index: 7, key: 'submitted_at', header: 'Submitted At', source: 'clientSubmittedAt', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 130 },
  { index: 8, key: 'updated_at', header: 'Updated At', source: 'updatedAt', type: 'metadata', section: 'Metadata', bg: COLOR_METADATA, width: 130 },

  // 9-17: Section 1 Facility Profile
  { index: 9, key: 'state_code', header: 'State Code', source: 'answers.q1_state', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 100 },
  { index: 10, key: 'state_label', header: 'State', source: 'answerLabels.q1_state', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 140 },
  { index: 11, key: 'district_code', header: 'District Code', source: 'answers.q2_district', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 120 },
  { index: 12, key: 'district_label', header: 'District', source: 'answerLabels.q2_district', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 140 },
  { index: 13, key: 'art_centre_code', header: 'ART Centre Code', source: 'answers.q3_art_centre', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 130 },
  { index: 14, key: 'art_centre_label', header: 'ART Centre', source: 'answerLabels.q3_art_centre', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 230 },
  { index: 15, key: 'role_code', header: 'Role Code', source: 'answers.q4_role', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 100 },
  { index: 16, key: 'role_label', header: 'Current Role', source: 'answerLabels.q4_role', type: 'single', section: 'Facility Profile', bg: COLOR_FACILITY, width: 150 },
  { index: 17, key: 'q4_role_other', header: 'Other Role Specification', source: 'otherSpecifyValues.q4_role', type: 'text', section: 'Facility Profile', bg: COLOR_FACILITY, width: 140 },

  // 18-31: Section 2 Mental Health Needs
  { index: 18, key: 'q5_prevalence', header: 'Q5 Prevalence', source: 'answerLabels.q5_prevalence', type: 'single', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 150 },
  { index: 19, key: 'q6_conditions', header: 'Q6 Conditions', source: 'answerLabels.q6_conditions', type: 'multi', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 220 },
  { index: 20, key: 'q6_conditions_other', header: 'Q6 Other Specification', source: 'otherSpecifyValues.q6_conditions', type: 'text', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 140 },
  { index: 21, key: 'q7_specialised_support', header: 'Q7 Specialised Support', source: 'answerLabels.q7_specialised_support', type: 'multi', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 200 },
  { index: 22, key: 'q8_vulnerable_groups', header: 'Q8 Vulnerable Groups', source: 'answerLabels.q8_vulnerable_groups', type: 'multi', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 200 },
  { index: 23, key: 'q8_vulnerable_groups_other', header: 'Q8 Other Specification', source: 'otherSpecifyValues.q8_vulnerable_groups', type: 'text', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 140 },
  { index: 24, key: 'q9_care_journey_points', header: 'Q9 Care Journey Points', source: 'answerLabels.q9_care_journey_points', type: 'multi', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 200 },
  { index: 25, key: 'q9_care_journey_points_other', header: 'Q9 Other Specification', source: 'otherSpecifyValues.q9_care_journey_points', type: 'text', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 140 },
  { index: 26, key: 'q10_art_adherence', header: 'Q10 ART Adherence', source: 'answers.q10_impact_matrix.row_adherence', type: 'matrix', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 130 },
  { index: 27, key: 'q10_retention_in_care', header: 'Q10 Retention in HIV Care', source: 'answers.q10_impact_matrix.row_retention', type: 'matrix', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 130 },
  { index: 28, key: 'q10_timely_art_initiation', header: 'Q10 Timely ART Initiation', source: 'answers.q10_impact_matrix.row_timely_initiation', type: 'matrix', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 130 },
  { index: 29, key: 'q10_appointment_attendance', header: 'Q10 Appointment Attendance', source: 'answers.q10_impact_matrix.row_appointment_attendance', type: 'matrix', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 130 },
  { index: 30, key: 'q10_viral_suppression', header: 'Q10 Viral Suppression and Treatment Outcomes', source: 'answers.q10_impact_matrix.row_viral_suppression', type: 'matrix', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 140 },
  { index: 31, key: 'q10_overall_qol', header: 'Q10 Overall Quality of Life', source: 'answers.q10_impact_matrix.row_quality_of_life', type: 'matrix', section: 'Mental Health Needs', bg: COLOR_NEEDS, width: 140 },

  // 32-44: Section 3 Integration & Services
  { index: 32, key: 'q11_identification_approaches', header: 'Q11 Identification Approaches', source: 'answerLabels.q11_identification_approaches', type: 'multi', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 200 },
  { index: 33, key: 'q11_identification_approaches_other', header: 'Q11 Other Specification', source: 'otherSpecifyValues.q11_identification_approaches', type: 'text', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 34, key: 'q12_screening_tools', header: 'Q12 Screening Tools', source: 'answerLabels.q12_screening_tools', type: 'multi', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 170 },
  { index: 35, key: 'q12_screening_tools_other', header: 'Q12 Other Tool Specification', source: 'otherSpecifyValues.q12_screening_tools', type: 'text', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 130 },
  { index: 36, key: 'q13_recognising_common_conditions', header: 'Q13 Recognising Common Conditions', source: 'answers.q13_confidence_matrix.row_recognising_common', type: 'matrix', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 37, key: 'q13_identifying_suicide_risk', header: 'Q13 Identifying Suicide/Self-Harm or Urgent Risk', source: 'answers.q13_confidence_matrix.row_identifying_suicide_risk', type: 'matrix', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 38, key: 'q13_triaging_specialist_assessment', header: 'Q13 Triaging for Specialist Assessment', source: 'answers.q13_confidence_matrix.row_triaging_specialist', type: 'matrix', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 39, key: 'q14_service_adequacy', header: 'Q14 Service Adequacy', source: 'answerLabels.q14_service_adequacy', type: 'single', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 40, key: 'q15_referral_pathway', header: 'Q15 Referral Pathway', source: 'answerLabels.q15_referral_pathways', type: 'single', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 170 },
  { index: 41, key: 'q16_referral_feedback', header: 'Q16 Referral Feedback', source: 'answerLabels.q16_feedback_frequency', type: 'single', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 42, key: 'q17_referral_destinations', header: 'Q17 Referral Destinations', source: 'answerLabels.q17_referral_destinations', type: 'multi', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 200 },
  { index: 43, key: 'q17_referral_destinations_other', header: 'Q17 Other Specification', source: 'otherSpecifyValues.q17_referral_destinations', type: 'text', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 140 },
  { index: 44, key: 'q18_primary_referral_destination', header: 'Q18 Primary Referral Destination', source: 'answerLabels.q18_primary_destination', type: 'single', section: 'Integration & Services', bg: COLOR_INTEGRATION, width: 180 },

  // 45-47: Section 4 Recommendations (v1.0.0 has 3, v1.1.0 has 1 optional recommendation in Col 45)
  { index: 45, key: 'q19_recommendation_1', header: 'Q19 Recommendation / Recommendation 1', source: 'answers.q19_recommendation', type: 'text', section: 'Recommendations', bg: COLOR_RECOMMENDATIONS, width: 220 },
  { index: 46, key: 'q19_recommendation_2', header: 'Q19 Recommendation 2 (v1.0.0)', source: 'answers.q19_rec2', type: 'text', section: 'Recommendations', bg: COLOR_RECOMMENDATIONS, width: 220 },
  { index: 47, key: 'q19_recommendation_3', header: 'Q19 Recommendation 3 (v1.0.0)', source: 'answers.q19_rec3', type: 'text', section: 'Recommendations', bg: COLOR_RECOMMENDATIONS, width: 220 },

  // 48-50: Audit & Revisions
  { index: 48, key: 'edit_reason', header: 'Edit Reason', source: 'editReason', type: 'text', section: 'Audit', bg: COLOR_AUDIT, width: 180 },
  { index: 49, key: 'last_exported_at', header: 'Last Exported At', source: 'lastExportedAt', type: 'metadata', section: 'Audit', bg: COLOR_AUDIT, width: 140 },
  { index: 50, key: 'export_job_id', header: 'Export Job ID', source: 'exportJobId', type: 'metadata', section: 'Audit', bg: COLOR_AUDIT, width: 140 },
];

/**
 * Format rating labels for matrix rows (supports both v1.0.0 and v1.1.0 scales)
 */
export function formatMatrixRatingLabel(val: unknown): string {
  if (val === undefined || val === null || val === '') return '';
  const str = String(val).toLowerCase();
  if (str.includes('dont_know') || str.includes("don't know")) return "I don’t know";
  if (str === '5' || str.includes('very_major')) return 'Very major impact (5)';
  if (str === '4' || str.includes('major')) return 'Major impact (4)';
  if (str === '3' || str.includes('moderate')) return 'Moderate impact (3)';
  if (str === '2' || str.includes('slight')) return 'Slight impact (2)';
  if (str === '1' || str.includes('no_impact')) return 'No impact (1)';
  if (str.includes('unable')) return 'Unable to assess';
  return String(val);
}

/**
 * Format confidence rating labels (supports both v1.0.0 and v1.1.0 scales)
 */
export function formatConfidenceRatingLabel(val: unknown): string {
  if (val === undefined || val === null || val === '') return '';
  const str = String(val).toLowerCase();
  if (str.includes('dont_know') || str.includes("don't know")) return "I don’t know";
  if (str.includes('not_part')) return 'Not part of my role';
  if (str.includes('not_at_all') || str === 'not_confident' || str === 'col_not_confident') return 'Not at all confident';
  if (str.includes('extremely')) return 'Extremely confident (5)';
  if (str.includes('very_confident') || str === '4') return 'Very confident (4)';
  if (str.includes('moderately')) return 'Moderately confident (3)';
  if (str.includes('slightly')) return 'Slightly confident (2)';
  return String(val);
}

/**
 * Map canonical submission into exact 50-column row array matching the manifest.
 * Version-aware: handles both v1.0.0 and v1.1.0 seamlessly.
 */
export function mapSubmissionToManifestRow(
  submission: Record<string, any>,
  answerLabels?: Record<string, any>,
): string[] {
  const answers = submission.answers || {};
  const labels = answerLabels || submission.answerLabels || {};
  const others = submission.otherSpecifyValues || {};
  const q10 = answers.q10_impact_matrix || {};
  const q13 = answers.q13_confidence_matrix || {};
  const isV1_1 = String(submission.formVersion || '').includes('1.1');

  const getMultiString = (key: string): string => {
    if (labels[key]) {
      if (Array.isArray(labels[key])) return labels[key].join('; ');
      return String(labels[key]);
    }
    const val = answers[key];
    if (Array.isArray(val)) return val.join('; ');
    return String(val || '');
  };

  const getSingleString = (key: string): string => {
    if (labels[key] !== undefined && labels[key] !== null && String(labels[key]).trim() !== '') {
      return String(labels[key]);
    }
    return String(answers[key] || '');
  };

  const rowValues: string[] = [
    // 1-8: Metadata
    String(submission.submissionId || ''),
    String(submission.revisionNumber || 1),
    String(submission.serverStatus || 'accepted'),
    String(submission.sheetsStatus || 'exported'),
    String(submission.formId || 'art-centre-mental-health'),
    'v' + String(submission.formVersion || '1.1.0'),
    String(submission.clientSubmittedAt || submission.submittedAt || new Date().toISOString()),
    String(submission.serverAcceptedAt || submission.updatedAt || new Date().toISOString()),

    // 9-17: Section 1 Facility Profile
    String(answers.q1_state || ''),
    getSingleString('q1_state') || String(others.q1_state || ''),
    String(answers.q2_district || ''),
    getSingleString('q2_district') || String(others.q2_district || ''),
    String(answers.q3_art_centre || ''),
    getSingleString('q3_art_centre') || String(others.q3_art_centre || ''),
    String(answers.q4_role || ''),
    getSingleString('q4_role') || String(others.q4_role || ''),
    String(others.q4_role || ''),

    // 18-31: Section 2 Mental Health Needs
    getSingleString('q5_prevalence'),
    getMultiString('q6_conditions'),
    String(others.q6_conditions || ''),
    getMultiString('q7_specialised_support'),
    getMultiString('q8_vulnerable_groups'),
    String(others.q8_vulnerable_groups || ''),
    getMultiString('q9_care_journey_points'),
    String(others.q9_care_journey_points || ''),
    formatMatrixRatingLabel(q10.row_adherence),
    formatMatrixRatingLabel(q10.row_retention),
    formatMatrixRatingLabel(q10.row_timely_initiation),
    formatMatrixRatingLabel(q10.row_appointment_attendance),
    formatMatrixRatingLabel(q10.row_viral_suppression),
    formatMatrixRatingLabel(q10.row_quality_of_life),

    // 32-44: Section 3 Integration & Services
    getMultiString('q11_identification_approaches'),
    String(others.q11_identification_approaches || ''),
    getMultiString('q12_screening_tools'),
    String(others.q12_screening_tools || ''),
    formatConfidenceRatingLabel(q13.row_recognising_common),
    formatConfidenceRatingLabel(q13.row_identifying_suicide_risk),
    formatConfidenceRatingLabel(q13.row_triaging_specialist),
    getSingleString('q14_service_adequacy'),
    getSingleString('q15_referral_pathways'),
    getSingleString('q16_feedback_frequency'),
    getMultiString('q17_referral_destinations'),
    String(others.q17_referral_destinations || ''),
    getSingleString('q18_primary_destination'),

    // 45-47: Section 4 Recommendations (v1.1.0 uses single recommendation in Col 45)
    String(answers.q19_recommendation || answers.q19_rec1 || ''),
    isV1_1 ? '' : String(answers.q19_rec2 || ''),
    isV1_1 ? '' : String(answers.q19_rec3 || ''),

    // 48-50: Audit & Revisions
    String(submission.editReason || (Number(submission.revisionNumber) > 1 ? 'Amendment' : 'Initial submission')),
    new Date().toISOString(),
    String(submission.exportJobId || submission.requestId || `exp_${String(submission.submissionId || '').slice(0, 8)}`),
  ];

  // Mandatory assertion: Exactly 50 columns
  if (rowValues.length !== CANONICAL_EXPORT_MANIFEST.length) {
    throw new Error(
      `Manifest Alignment Error: Expected exactly ${CANONICAL_EXPORT_MANIFEST.length} columns, but generated ${rowValues.length} values.`,
    );
  }

  return rowValues;
}
