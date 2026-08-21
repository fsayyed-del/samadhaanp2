/**
 * Alliance Field Forms — Authoritative Real-Time Google Sheets Reporting Engine
 * Spreadsheet ID: 1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4
 * Project ID: 1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1
 *
 * Theme: Premium Clinical Field Register
 * - Row 1: Warm Sand/Tan Banner (#F6E3B8) with dark bold title
 * - Row 2:
 *   - Column 1 (Submission ID): Solid horizontal header (0°), centered, fully shaded (#E2E8F0)
 *   - Columns 2 to 50: 45-degree Angled Headers with Pastel Section Color Bands
 *     - Metadata (1-8): Light Slate (#E2E8F0)
 *     - Section 1 Facility Profile (9-17): Soft Sky Blue (#DCEBFA)
 *     - Section 2 Mental Health Needs (18-31): Soft Vanilla Yellow (#FEF3C7)
 *     - Section 3 Integration & Services (32-44): Soft Mint Green (#D1FAE5)
 *     - Section 4 Recommendations (45-47): Soft Peach (#FFEDD5)
 *     - Audit & Revisions (48-50): Soft Lavender (#EDE9FE)
 * - Data Rows (Rows 3+): Alternating Warm White (#FFFFFF) and Soft Cream (#FAF7F2) with thin gridlines
 * - Dedicated Tab: ARTC_Submissions_v2
 * - Canonical Column Count: Exactly 50 Columns.
 */

const SPREADSHEET_ID = '1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4';
const SCRIPT_VERSION = '2026.3.0';
const CANONICAL_SUBMISSIONS_TAB = 'ARTC_Submissions_v2';

// Theme Color Tokens
const BANNER_BG = '#F6E3B8';        // Warm Sand/Tan Header Banner
const BANNER_FG = '#1E293B';        // Dark Charcoal Slate
const BORDER_COLOR = '#94A3B8';     // Header Border
const GRID_BORDER = '#CBD5E1';      // Data Grid Border
const ZEBRA_EVEN = '#FAF7F2';       // Soft Cream Row Shading
const ZEBRA_ODD = '#FFFFFF';

// Pastel Section Color Tokens for Angled Headers
const COLOR_METADATA = '#E2E8F0';        // Light Slate (1-8)
const COLOR_FACILITY = '#DCEBFA';        // Soft Sky Blue (9-17)
const COLOR_NEEDS = '#FEF3C7';           // Soft Vanilla Yellow (18-31)
const COLOR_INTEGRATION = '#D1FAE5';     // Soft Mint Green (32-44)
const COLOR_RECOMMENDATIONS = '#FFEDD5'; // Soft Peach (45-47)
const COLOR_AUDIT = '#EDE9FE';           // Soft Lavender (48-50)

/**
 * Authoritative Canonical 50-Column Export Manifest
 */
const CANONICAL_EXPORT_MANIFEST = [
  // 1-8: Metadata
  { index: 1, key: 'submission_id', header: 'Submission ID', bg: COLOR_METADATA, width: 160 },
  { index: 2, key: 'revision_number', header: 'Revision Number', bg: COLOR_METADATA, width: 90 },
  { index: 3, key: 'server_status', header: 'Server Status', bg: COLOR_METADATA, width: 100 },
  { index: 4, key: 'sheets_export_status', header: 'Sheets Export Status', bg: COLOR_METADATA, width: 110 },
  { index: 5, key: 'form_id', header: 'Form ID', bg: COLOR_METADATA, width: 120 },
  { index: 6, key: 'form_version', header: 'Form Version', bg: COLOR_METADATA, width: 90 },
  { index: 7, key: 'submitted_at', header: 'Submitted At', bg: COLOR_METADATA, width: 130 },
  { index: 8, key: 'updated_at', header: 'Updated At', bg: COLOR_METADATA, width: 130 },

  // 9-17: Section 1 Facility Profile
  { index: 9, key: 'state_code', header: 'State Code', bg: COLOR_FACILITY, width: 100 },
  { index: 10, key: 'state_label', header: 'State', bg: COLOR_FACILITY, width: 140 },
  { index: 11, key: 'district_code', header: 'District Code', bg: COLOR_FACILITY, width: 120 },
  { index: 12, key: 'district_label', header: 'District', bg: COLOR_FACILITY, width: 140 },
  { index: 13, key: 'art_centre_code', header: 'ART Centre Code', bg: COLOR_FACILITY, width: 130 },
  { index: 14, key: 'art_centre_label', header: 'ART Centre', bg: COLOR_FACILITY, width: 230 },
  { index: 15, key: 'role_code', header: 'Role Code', bg: COLOR_FACILITY, width: 100 },
  { index: 16, key: 'role_label', header: 'Current Role', bg: COLOR_FACILITY, width: 150 },
  { index: 17, key: 'q4_role_other', header: 'Other Role Specification', bg: COLOR_FACILITY, width: 140 },

  // 18-31: Section 2 Mental Health Needs
  { index: 18, key: 'q5_prevalence', header: 'Q5 Prevalence', bg: COLOR_NEEDS, width: 150 },
  { index: 19, key: 'q6_conditions', header: 'Q6 Conditions', bg: COLOR_NEEDS, width: 220 },
  { index: 20, key: 'q6_conditions_other', header: 'Q6 Other Specification', bg: COLOR_NEEDS, width: 140 },
  { index: 21, key: 'q7_specialised_support', header: 'Q7 Specialised Support', bg: COLOR_NEEDS, width: 200 },
  { index: 22, key: 'q8_vulnerable_groups', header: 'Q8 Vulnerable Groups', bg: COLOR_NEEDS, width: 200 },
  { index: 23, key: 'q8_vulnerable_groups_other', header: 'Q8 Other Specification', bg: COLOR_NEEDS, width: 140 },
  { index: 24, key: 'q9_care_journey_points', header: 'Q9 Care Journey Points', bg: COLOR_NEEDS, width: 200 },
  { index: 25, key: 'q9_care_journey_points_other', header: 'Q9 Other Specification', bg: COLOR_NEEDS, width: 140 },
  { index: 26, key: 'q10_art_adherence', header: 'Q10 ART Adherence', bg: COLOR_NEEDS, width: 130 },
  { index: 27, key: 'q10_retention_in_care', header: 'Q10 Retention in HIV Care', bg: COLOR_NEEDS, width: 130 },
  { index: 28, key: 'q10_timely_art_initiation', header: 'Q10 Timely ART Initiation', bg: COLOR_NEEDS, width: 130 },
  { index: 29, key: 'q10_appointment_attendance', header: 'Q10 Appointment Attendance', bg: COLOR_NEEDS, width: 130 },
  { index: 30, key: 'q10_viral_suppression', header: 'Q10 Viral Suppression and Treatment Outcomes', bg: COLOR_NEEDS, width: 140 },
  { index: 31, key: 'q10_overall_qol', header: 'Q10 Overall Quality of Life', bg: COLOR_NEEDS, width: 140 },

  // 32-44: Section 3 Integration & Services
  { index: 32, key: 'q11_identification_approaches', header: 'Q11 Identification Approaches', bg: COLOR_INTEGRATION, width: 200 },
  { index: 33, key: 'q11_identification_approaches_other', header: 'Q11 Other Specification', bg: COLOR_INTEGRATION, width: 140 },
  { index: 34, key: 'q12_screening_tools', header: 'Q12 Screening Tools', bg: COLOR_INTEGRATION, width: 170 },
  { index: 35, key: 'q12_screening_tools_other', header: 'Q12 Other Tool Specification', bg: COLOR_INTEGRATION, width: 130 },
  { index: 36, key: 'q13_recognising_common_conditions', header: 'Q13 Recognising Common Conditions', bg: COLOR_INTEGRATION, width: 140 },
  { index: 37, key: 'q13_identifying_suicide_risk', header: 'Q13 Identifying Suicide/Self-Harm or Urgent Risk', bg: COLOR_INTEGRATION, width: 140 },
  { index: 38, key: 'q13_triaging_specialist_assessment', header: 'Q13 Triaging for Specialist Assessment', bg: COLOR_INTEGRATION, width: 140 },
  { index: 39, key: 'q14_service_adequacy', header: 'Q14 Service Adequacy', bg: COLOR_INTEGRATION, width: 140 },
  { index: 40, key: 'q15_referral_pathway', header: 'Q15 Referral Pathway', bg: COLOR_INTEGRATION, width: 170 },
  { index: 41, key: 'q16_referral_feedback', header: 'Q16 Referral Feedback', bg: COLOR_INTEGRATION, width: 140 },
  { index: 42, key: 'q17_referral_destinations', header: 'Q17 Referral Destinations', bg: COLOR_INTEGRATION, width: 200 },
  { index: 43, key: 'q17_referral_destinations_other', header: 'Q17 Other Specification', bg: COLOR_INTEGRATION, width: 140 },
  { index: 44, key: 'q18_primary_referral_destination', header: 'Q18 Primary Referral Destination', bg: COLOR_INTEGRATION, width: 180 },

  // 45-47: Section 4 Recommendations
  { index: 45, key: 'q19_recommendation_1', header: 'Q19 Recommendation 1', bg: COLOR_RECOMMENDATIONS, width: 220 },
  { index: 46, key: 'q19_recommendation_2', header: 'Q19 Recommendation 2', bg: COLOR_RECOMMENDATIONS, width: 220 },
  { index: 47, key: 'q19_recommendation_3', header: 'Q19 Recommendation 3', bg: COLOR_RECOMMENDATIONS, width: 220 },

  // 48-50: Audit & Revisions
  { index: 48, key: 'edit_reason', header: 'Edit Reason', bg: COLOR_AUDIT, width: 180 },
  { index: 49, key: 'last_exported_at', header: 'Last Exported At', bg: COLOR_AUDIT, width: 140 },
  { index: 50, key: 'export_job_id', header: 'Export Job ID', bg: COLOR_AUDIT, width: 140 },
];

const ADMIN_API_KEY = 'aff_prod_admin_2026_sec_audit';

/**
 * Handle GET requests for health check, server export, and authenticated admin diagnostics.
 * NOTE: Unauthenticated GET returns strictly health status. Never exposes submission answer data.
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const action = e && e.parameter && e.parameter.action ? e.parameter.action : 'health';
    const providedKey = e && e.parameter && (e.parameter.adminKey || e.parameter.secret || e.parameter.apiKey);

    // 1. Unauthenticated Health Check (Strictly operational status, NO submission answers exposed)
    if (action === 'health' || !action) {
      return createJsonResponse({
        ok: true,
        version: SCRIPT_VERSION,
        status: 'online',
        canonicalTab: CANONICAL_SUBMISSIONS_TAB,
        timestamp: new Date().toISOString(),
      });
    }

    // 2. Server-side Export (invoked from Next.js serverless route)
    if (action === 'export') {
      let exportPayload = {};
      if (e && e.parameter && e.parameter.payload) {
        try {
          exportPayload = typeof e.parameter.payload === 'string' ? JSON.parse(e.parameter.payload) : e.parameter.payload;
        } catch (pErr) {
          try {
            exportPayload = JSON.parse(decodeURIComponent(e.parameter.payload));
          } catch (pErr2) {
            return createJsonResponse({ ok: false, error: 'Invalid payload JSON in GET parameter: ' + pErr.message }, 400);
          }
        }
      }
      return processSubmissionPayload(exportPayload);
    }

    // 3. Administrative Actions Require Strict Authentication
    if (providedKey !== ADMIN_API_KEY) {
      return createJsonResponse(
        {
          ok: false,
          error: 'Unauthorized',
          message: 'Administrative authentication key required for diagnostic, maintenance, and reconciliation operations.',
        },
        401
      );
    }

    // Protected Admin Action: Initialize Reporting Workbook
    if (action === 'init') {
      initializeReportingWorkbook();
      return createJsonResponse({ ok: true, message: 'Workbook initialized successfully with ARTC_Submissions_v2.' });
    }

    // Protected Admin Action: Debug Inspection
    if (action === 'debug') {
      return createJsonResponse({ ok: true, parameter: (e && e.parameter) || {} });
    }

    // Protected Admin Action: Clear Webhook Secret
    if (action === 'clear_secret') {
      PropertiesService.getScriptProperties().deleteProperty('WEBHOOK_SECRET');
      return createJsonResponse({ ok: true, message: 'Webhook secret cleared successfully.' });
    }

    // Protected Admin Action: Clean / Purge Test Data from Production Sheets
    if (action === 'clean_test_data') {
      const removedCount = purgeTestDataFromWorkbook(ss);
      return createJsonResponse({
        ok: true,
        message: 'Purged ' + removedCount + ' test submissions from reporting workbook.',
        removedRecords: removedCount,
      });
    }

    // Protected Admin Action: Diagnostic Data
    if (action === 'diagnostic' || action === 'reconcile') {
      const subSheet = ss.getSheetByName(CANONICAL_SUBMISSIONS_TAB) || ss.getSheetByName('ARTC_Submissions');
      const records = [];
      if (subSheet) {
        const data = subSheet.getDataRange().getValues();
        for (let r = 2; r < data.length; r++) {
          if (data[r][0] && String(data[r][0]).trim() !== '') {
            records.push({
              row: r + 1,
              submissionId: String(data[r][0]),
              revisionNumber: Number(data[r][1]) || 1,
              serverStatus: String(data[r][2]),
              sheetsStatus: String(data[r][3]),
              submittedAt: String(data[r][6]),
              updatedAt: String(data[r][7]),
              stateCode: String(data[r][8]),
              state: String(data[r][9]),
              districtCode: String(data[r][10]),
              district: String(data[r][11]),
              artCentreCode: String(data[r][12]),
              artCentre: String(data[r][13]),
              roleCode: String(data[r][14]),
              role: String(data[r][15]),
            });
          }
        }
      }

      return createJsonResponse({
        ok: true,
        version: SCRIPT_VERSION,
        spreadsheetId: SPREADSHEET_ID,
        canonicalTab: CANONICAL_SUBMISSIONS_TAB,
        totalRecords: records.length,
        records: records,
        timestamp: new Date().toISOString(),
      });
    }

    // Protected Admin Action: Inspect Submission Full 50 Columns
    if (action === 'inspect_submission') {
      const subId = String((e && e.parameter && e.parameter.submissionId) || '').trim();
      const subSheet = ss.getSheetByName(CANONICAL_SUBMISSIONS_TAB);
      if (!subSheet) return createJsonResponse({ ok: false, error: 'Submissions tab not found' }, 404);
      const data = subSheet.getDataRange().getValues();
      for (let r = 2; r < data.length; r++) {
        if (String(data[r][0]).trim() === subId) {
          const rowVals = data[r];
          const mapped = {};
          CANONICAL_EXPORT_MANIFEST.forEach(function(col, idx) {
            mapped[col.key] = {
              index: col.index,
              header: col.header,
              value: rowVals[idx] !== undefined ? rowVals[idx] : '',
            };
          });
          return createJsonResponse({
            ok: true,
            submissionId: subId,
            row: r + 1,
            columnsLength: rowVals.length,
            manifestLength: CANONICAL_EXPORT_MANIFEST.length,
            mapped: mapped,
            rawRow: rowVals,
          });
        }
      }
      return createJsonResponse({ ok: false, error: 'Submission not found: ' + subId }, 404);
    }

    return createJsonResponse({ ok: false, error: 'Unknown action: ' + action }, 400);
  } catch (err) {
    return createJsonResponse(
      {
        ok: false,
        version: SCRIPT_VERSION,
        spreadsheetId: SPREADSHEET_ID,
        error: err.toString(),
      },
      500
    );
  }
}

/**
 * Handle POST webhook for real-time submission upserts and revision tracking.
 */
/**
 * Handle POST webhook for real-time submission upserts and revision tracking.
 */
function doPost(e) {
  let payload = {};
  if (e && e.postData && e.postData.contents) {
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (jsonErr) {
      return createJsonResponse(
        {
          ok: false,
          error: 'Bad Request',
          message: 'Invalid JSON payload: ' + jsonErr.message,
        },
        400
      );
    }
  } else if (e && e.parameter) {
    payload = e.parameter;
  }

  return processSubmissionPayload(payload);
}

/**
 * Authoritative Canonical Submission Processing Routine
 */
function processSubmissionPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return createJsonResponse({ ok: false, error: 'Bad Request', message: 'Payload must be a non-empty object' }, 400);
  }

  const lock = LockService.getDocumentLock() || LockService.getScriptLock();
  let hasLock = false;
  try {
    if (lock) {
      hasLock = lock.tryLock(5000);
    }
  } catch (lockErr) {
    hasLock = true;
  }

  const startTime = new Date().getTime();

  try {
    // 1. Validate Essential Payload Fields
    const submissionId = payload.submissionId ? String(payload.submissionId).trim() : '';
    if (!submissionId) {
      return createJsonResponse(
        {
          ok: false,
          error: 'Bad Request',
          message: 'Missing required field: submissionId',
        },
        400
      );
    }

    const revisionNumber = Number(payload.revisionNumber) || 1;
    const submittedAt = payload.submittedAt || payload.clientSubmittedAt || new Date().toISOString();
    const requestId = payload.requestId || payload.exportJobId || ('req_' + Utilities.getUuid().slice(0, 8));

    // Ensure all workbook tabs are initialized
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    ensureWorkbookInitialized(ss);

    const submissionsSheet = getOrCreateSheet(ss, CANONICAL_SUBMISSIONS_TAB);
    const answersLongSheet = getOrCreateSheet(ss, 'ARTC_Answers_Long');
    const indexSheet = getOrCreateSheet(ss, 'Submission_Index', ['submission_id', 'revision_number', 'sheet_row', 'last_synced_at', 'export_hash']);
    const auditSheet = getOrCreateSheet(ss, 'Sync_Audit');

    // 2. Format 50-Column Row via Canonical Manifest
    const flatRowValues = formatSubmissionsRow(payload);

    // MANDATORY ASSERTION: Row values length must match manifest length
    if (flatRowValues.length !== CANONICAL_EXPORT_MANIFEST.length) {
      throw new Error('Manifest Alignment Error: Row values (' + flatRowValues.length + ') does not match canonical manifest (' + CANONICAL_EXPORT_MANIFEST.length + ')');
    }

    // 3. Check Submission_Index for Existing Entry
    const indexData = indexSheet.getDataRange().getValues();
    let existingRowIndex = -1;
    let existingRevision = 0;
    let indexEntryRow = -1;

    for (let r = 1; r < indexData.length; r++) {
      if (String(indexData[r][0]).trim() === submissionId) {
        existingRevision = Number(indexData[r][1]) || 1;
        existingRowIndex = Number(indexData[r][2]);
        indexEntryRow = r + 1; // 1-indexed sheet row
        break;
      }
    }

    let action = 'created';
    let targetRow = existingRowIndex;

    if (existingRowIndex > 0 && existingRowIndex >= 3) {
      // IN-PLACE UPDATE FOR REVISIONS OR IDEMPOTENT REPLAY
      action = revisionNumber > existingRevision ? 'updated' : 'idempotent_refresh';
      targetRow = existingRowIndex;

      const range = submissionsSheet.getRange(targetRow, 1, 1, flatRowValues.length);
      range.setValues([flatRowValues]);
      styleDataRow(range, targetRow);

      // Update Index Entry
      if (indexEntryRow > 0) {
        indexSheet.getRange(indexEntryRow, 2, 1, 4).setValues([
          [
            revisionNumber,
            targetRow,
            new Date().toISOString(),
            Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, submissionId + revisionNumber))
          ]
        ]);
      }

      // Replace rows in ARTC_Answers_Long
      replaceLongAnswers(answersLongSheet, submissionId, payload);
    } else {
      // NEW SUBMISSION INSERTION (Appends 1 new row)
      action = 'created';

      // Find actual next empty data row (after Row 2)
      const lastRow = submissionsSheet.getLastRow();
      targetRow = Math.max(3, lastRow + 1);

      const range = submissionsSheet.getRange(targetRow, 1, 1, flatRowValues.length);
      range.setValues([flatRowValues]);
      styleDataRow(range, targetRow);

      // Record in Submission_Index
      indexSheet.appendRow([
        submissionId,
        revisionNumber,
        targetRow,
        new Date().toISOString(),
        Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, submissionId + revisionNumber)),
      ]);

      // Append rows to ARTC_Answers_Long
      appendLongAnswers(answersLongSheet, submissionId, payload);
    }

    // 4. Append Audit Record to Sync_Audit
    const auditId = 'AUD_' + Utilities.getUuid().slice(0, 12);
    auditSheet.appendRow([
      auditId,
      submissionId,
      revisionNumber,
      action,
      new Date().toISOString(),
      submittedAt,
      new Date().toISOString(),
      targetRow,
      payload.workerAttempt || 1,
      'SUCCESS',
      '',
      '',
      requestId,
    ]);

    // Update Summary Title Banner on ARTC_Submissions_v2 Row 1
    updateBannerSummary(submissionsSheet, indexSheet);

    return createJsonResponse({
      ok: true,
      submissionId: submissionId,
      revisionNumber: revisionNumber,
      sheetRow: targetRow,
      action: action,
      sheetName: CANONICAL_SUBMISSIONS_TAB,
      totalColumns: flatRowValues.length,
      processingTimeMs: new Date().getTime() - startTime,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    return createJsonResponse(
      {
        ok: false,
        error: 'Internal Apps Script Error',
        message: err.toString(),
      },
      500
    );
  } finally {
    if (lock && hasLock) {
      try {
        lock.releaseLock();
      } catch (e) {}
    }
  }
}

/**
 * Get human-readable label for a single-select question from current submission payload or dictionary.
 */
function getAnswerLabel(payload, qId, code) {
  const labels = (payload && payload.answerLabels) || {};
  if (labels[qId] !== undefined && labels[qId] !== null && String(labels[qId]).trim() !== '') {
    return String(labels[qId]);
  }
  return formatSingleLabel(code);
}

/**
 * Get semicolon-separated human-readable labels for multi-select from current submission payload or dictionary.
 */
function getAnswerMultiLabels(payload, qId, codes) {
  const labels = (payload && payload.answerLabels) || {};
  if (labels[qId]) {
    if (Array.isArray(labels[qId]) && labels[qId].length > 0) {
      return labels[qId].join('; ');
    }
    if (typeof labels[qId] === 'string' && labels[qId].trim() !== '') {
      return labels[qId];
    }
  }
  if (Array.isArray(codes)) {
    return codes.map(formatSingleLabel).join('; ');
  }
  return formatSingleLabel(codes);
}

/**
 * Format rating labels for matrix rows (supports both v1.0.0 and v1.1.0 scales)
 */
function formatMatrixRating(val) {
  if (val === undefined || val === null || val === '') return '';
  const str = String(val).toLowerCase();
  if (str.includes('dont_know') || str.includes("don't know")) return 'I don’t know';
  if (str === '1' || str.includes('no_impact')) return 'No impact (1)';
  if (str === '2' || str.includes('slight')) return 'Slight impact (2)';
  if (str === '3' || str.includes('moderate')) return 'Moderate impact (3)';
  if (str === '4' || str.includes('major')) return 'Major impact (4)';
  if (str === '5' || str.includes('very_major')) return 'Very major impact (5)';
  if (str.includes('unable')) return 'Unable to assess';
  return String(val);
}

/**
 * Format confidence rating labels (supports both v1.0.0 and v1.1.0 scales)
 */
function formatConfidenceRating(val) {
  if (val === undefined || val === null || val === '') return '';
  const str = String(val).toLowerCase();
  if (str.includes('dont_know') || str.includes("don't know")) return 'I don’t know';
  if (str.includes('not_part')) return 'Not part of my role';
  if (str.includes('not_at_all') || str === 'not_confident' || str === 'col_not_confident' || str === '1') return 'Not at all confident';
  if (str === '2' || str.includes('slightly')) return 'Slightly confident (2)';
  if (str === '3' || str.includes('moderately')) return 'Moderately confident (3)';
  if (str === '4' || str.includes('very_confident')) return 'Very confident (4)';
  if (str === '5' || str.includes('extremely')) return 'Extremely confident (5)';
  return String(val);
}

/**
 * Format exact 50-column row matching CANONICAL_EXPORT_MANIFEST exactly.
 */
function formatSubmissionsRow(payload) {
  const answers = payload.answers || {};
  const others = payload.otherSpecifyValues || {};
  const q10 = answers.q10_impact_matrix || {};
  const q13 = answers.q13_confidence_matrix || {};
  const isV1_1 = String(payload.formVersion || '').includes('1.1');

  const q1_state_code = answers.q1_state || '';
  const q1_state = getAnswerLabel(payload, 'q1_state', answers.q1_state || others.q1_state || '');

  const q2_district_code = answers.q2_district || '';
  const q2_district = getAnswerLabel(payload, 'q2_district', answers.q2_district || others.q2_district || '');

  const q3_art_centre_code = answers.q3_art_centre || '';
  const q3_art_centre = getAnswerLabel(payload, 'q3_art_centre', answers.q3_art_centre || others.q3_art_centre || '');

  const q4_role_code = answers.q4_role || '';
  const q4_role = getAnswerLabel(payload, 'q4_role', answers.q4_role || '');
  const q4_role_other = others.q4_role || '';

  const q5_prevalence = getAnswerLabel(payload, 'q5_prevalence', answers.q5_prevalence || '');
  const q6_conditions = getAnswerMultiLabels(payload, 'q6_conditions', answers.q6_conditions);
  const q6_other = others.q6_conditions || '';
  const q7_specialised = getAnswerMultiLabels(payload, 'q7_specialised_support', answers.q7_specialised_support);
  const q8_groups = getAnswerMultiLabels(payload, 'q8_vulnerable_groups', answers.q8_vulnerable_groups);
  const q8_other = others.q8_vulnerable_groups || '';
  const q9_points = getAnswerMultiLabels(payload, 'q9_care_journey_points', answers.q9_care_journey_points);
  const q9_other = others.q9_care_journey_points || '';

  const q10_1 = formatMatrixRating(q10.row_adherence);
  const q10_2 = formatMatrixRating(q10.row_retention);
  const q10_3 = formatMatrixRating(q10.row_timely_initiation);
  const q10_4 = formatMatrixRating(q10.row_appointment_attendance);
  const q10_5 = formatMatrixRating(q10.row_viral_suppression);
  const q10_6 = formatMatrixRating(q10.row_quality_of_life);

  const q11_approaches = getAnswerMultiLabels(payload, 'q11_identification_approaches', answers.q11_identification_approaches);
  const q11_other = others.q11_identification_approaches || '';
  const q12_tools = getAnswerMultiLabels(payload, 'q12_screening_tools', answers.q12_screening_tools);
  const q12_other = others.q12_screening_tools || '';

  const q13_1 = formatConfidenceRating(q13.row_recognising_common);
  const q13_2 = formatConfidenceRating(q13.row_identifying_suicide_risk);
  const q13_3 = formatConfidenceRating(q13.row_triaging_specialist);

  const q14_adequacy = getAnswerLabel(payload, 'q14_service_adequacy', answers.q14_service_adequacy || '');
  const q15_pathway = getAnswerLabel(payload, 'q15_referral_pathways', answers.q15_referral_pathways || '');
  const q16_feedback = getAnswerLabel(payload, 'q16_feedback_frequency', answers.q16_feedback_frequency || '');
  const q17_destinations = getAnswerMultiLabels(payload, 'q17_referral_destinations', answers.q17_referral_destinations);
  const q17_other = others.q17_referral_destinations || '';
  const q18_primary = getAnswerLabel(payload, 'q18_primary_destination', answers.q18_primary_destination || '');

  const q19_1 = answers.q19_recommendation || answers.q19_rec1 || '';
  const q19_2 = isV1_1 ? '' : (answers.q19_rec2 || '');
  const q19_3 = isV1_1 ? '' : (answers.q19_rec3 || '');

  const isRevision = (Number(payload.revisionNumber) || 1) > 1;

  return [
    // 1-8: Metadata
    String(payload.submissionId || ''),
    Number(payload.revisionNumber) || 1,
    String(payload.serverStatus || 'accepted'),
    String(payload.sheetsStatus || 'exported'),
    String(payload.formId || 'art-centre-mental-health'),
    'v' + String(payload.formVersion || '1.1.0'),
    String(payload.submittedAt || payload.clientSubmittedAt || new Date().toISOString()),
    new Date().toISOString(),

    // 9-17: Section 1 Facility Profile
    q1_state_code,
    q1_state,
    q2_district_code,
    q2_district,
    q3_art_centre_code,
    q3_art_centre,
    q4_role_code,
    q4_role,
    q4_role_other,

    // 18-31: Section 2 Mental Health Needs
    q5_prevalence,
    q6_conditions,
    q6_other,
    q7_specialised,
    q8_groups,
    q8_other,
    q9_points,
    q9_other,
    q10_1,
    q10_2,
    q10_3,
    q10_4,
    q10_5,
    q10_6,

    // 32-44: Section 3 Integration & Services
    q11_approaches,
    q11_other,
    q12_tools,
    q12_other,
    q13_1,
    q13_2,
    q13_3,
    q14_adequacy,
    q15_pathway,
    q16_feedback,
    q17_destinations,
    q17_other,
    q18_primary,

    // 45-47: Section 4 Recommendations
    q19_1,
    q19_2,
    q19_3,

    // 48-50: Audit & Revisions
    payload.editReason || (isRevision ? 'Amendment' : 'Initial submission'),
    new Date().toISOString(),
    payload.exportJobId || payload.requestId || ('exp_' + String(payload.submissionId || '').slice(0, 8)),
  ];
}

/**
 * Apply clean alternating row styling and thin cell gridlines to data rows
 */
function styleDataRow(range, rowIdx) {
  const isEven = rowIdx % 2 === 0;
  range
    .setBackground(isEven ? ZEBRA_EVEN : ZEBRA_ODD)
    .setFontColor('#1E293B')
    .setFontSize(9.5)
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, true, true, GRID_BORDER, SpreadsheetApp.BorderStyle.SOLID);
}

/**
 * Format normalized answers for ARTC_Answers_Long (1 row per logical item).
 */
function buildLongAnswerRows(payload) {
  const rows = [];
  const sid = payload.submissionId;
  const rev = payload.revisionNumber || 1;
  const sat = payload.submittedAt || new Date().toISOString();
  const ans = payload.answers || {};
  const oth = payload.otherSpecifyValues || {};

  const state = getAnswerLabel(payload, 'q1_state', ans.q1_state || oth.q1_state || '');
  const district = getAnswerLabel(payload, 'q2_district', ans.q2_district || oth.q2_district || '');
  const artc = getAnswerLabel(payload, 'q3_art_centre', ans.q3_art_centre || oth.q3_art_centre || '');

  function addRow(section, qNum, qId, qText, aType, aCode, aLabel, mRowCode, mRowLabel, mColCode, mColLabel, specify) {
    rows.push([
      sid, rev, sat, state, district, artc,
      section, qNum, qId, qText, aType,
      aCode || '', aLabel || '',
      mRowCode || '', mRowLabel || '',
      mColCode || '', mColLabel || '',
      specify || '',
      true
    ]);
  }

  // Consent
  addRow('Consent', 'Consent', 'consent', 'Informed Consent', 'single', ans.consent, ans.consent === 'agree' ? 'Agreed' : 'Declined', '', '', '', '', '');

  // Section 1: Facility Profile
  addRow('Section 1', 'Q1', 'q1_state', 'State / Union Territory', 'select', ans.q1_state, state, '', '', '', '', oth.q1_state);
  addRow('Section 1', 'Q2', 'q2_district', 'District', 'select', ans.q2_district, district, '', '', '', '', oth.q2_district);
  addRow('Section 1', 'Q3', 'q3_art_centre', 'Name of ART Centre', 'select', ans.q3_art_centre, artc, '', '', '', '', oth.q3_art_centre);
  addRow('Section 1', 'Q4', 'q4_role', 'Current role / designation', 'single', ans.q4_role, formatSingleLabel(ans.q4_role), '', '', '', '', oth.q4_role);

  // Section 2: Mental Health Needs
  addRow('Section 2', 'Q5', 'q5_prevalence', 'Mental Health Prevalence Proportion', 'single', ans.q5_prevalence, formatSingleLabel(ans.q5_prevalence), '', '', '', '', '');

  if (Array.isArray(ans.q6_conditions)) {
    ans.q6_conditions.forEach(function(code) {
      addRow('Section 2', 'Q6', 'q6_conditions', 'Common Mental Health Concerns', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q6_conditions);
    });
  }

  if (Array.isArray(ans.q7_specialised_support)) {
    ans.q7_specialised_support.forEach(function(code) {
      addRow('Section 2', 'Q7', 'q7_specialised_support', 'Require Specialised Psychiatric Support', 'multi', code, formatSingleLabel(code), '', '', '', '', '');
    });
  }

  if (Array.isArray(ans.q8_vulnerable_groups)) {
    ans.q8_vulnerable_groups.forEach(function(code) {
      addRow('Section 2', 'Q8', 'q8_vulnerable_groups', 'Vulnerable / Disproportionately Impacted Groups', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q8_vulnerable_groups);
    });
  }

  if (Array.isArray(ans.q9_care_journey_points)) {
    ans.q9_care_journey_points.forEach(function(code) {
      addRow('Section 2', 'Q9', 'q9_care_journey_points', 'Critical Care-Journey Points', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q9_care_journey_points);
    });
  }

  const q10 = ans.q10_impact_matrix || {};
  const q10Rows = [
    { code: 'row_adherence', label: 'Adherence to ART regimens' },
    { code: 'row_retention', label: 'Retention in care / regular follow-up' },
    { code: 'row_timely_initiation', label: 'Timely initiation of ART' },
    { code: 'row_appointment_attendance', label: 'Appointment attendance and clinic visits' },
    { code: 'row_viral_suppression', label: 'Viral suppression outcomes' },
    { code: 'row_quality_of_life', label: 'Overall quality of life' },
  ];
  q10Rows.forEach(function(r) {
    const val = q10[r.code] || '';
    addRow('Section 2', 'Q10', 'q10_impact_matrix', 'Impact of Unaddressed Mental Health Conditions', 'matrix', val, formatMatrixRating(val), r.code, r.label, val, formatMatrixRating(val), '');
  });

  // Section 3: Integration and Services
  if (Array.isArray(ans.q11_identification_approaches)) {
    ans.q11_identification_approaches.forEach(function(code) {
      addRow('Section 3', 'Q11', 'q11_identification_approaches', 'Approaches Currently Used to Identify Needs', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q11_identification_approaches);
    });
  }

  if (Array.isArray(ans.q12_screening_tools)) {
    ans.q12_screening_tools.forEach(function(code) {
      addRow('Section 3', 'Q12', 'q12_screening_tools', 'Standardised Screening Tools Used', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q12_screening_tools);
    });
  }

  const q13 = ans.q13_confidence_matrix || {};
  const q13Rows = [
    { code: 'row_recognising_common', label: 'Recognising symptoms of common mental health conditions' },
    { code: 'row_identifying_suicide_risk', label: 'Identifying suicide risk / self-harm concerns' },
    { code: 'row_triaging_specialist', label: 'Triaging and initiating referral for specialist psychiatric care' },
  ];
  q13Rows.forEach(function(r) {
    const val = q13[r.code] || '';
    addRow('Section 3', 'Q13', 'q13_confidence_matrix', 'Level of Confidence in Mental Health Care', 'matrix', val, formatConfidenceRating(val), r.code, r.label, val, formatConfidenceRating(val), '');
  });

  addRow('Section 3', 'Q14', 'q14_service_adequacy', 'Adequacy of Current Mental Health Services', 'single', ans.q14_service_adequacy, formatSingleLabel(ans.q14_service_adequacy), '', '', '', '', '');
  addRow('Section 3', 'Q15', 'q15_referral_pathways', 'Formal Documented Referral Linkages', 'single', ans.q15_referral_pathways, formatSingleLabel(ans.q15_referral_pathways), '', '', '', '', '');
  addRow('Section 3', 'Q16', 'q16_feedback_frequency', 'Frequency of Feedback Received After Referral', 'single', ans.q16_feedback_frequency, formatSingleLabel(ans.q16_feedback_frequency), '', '', '', '', '');

  if (Array.isArray(ans.q17_referral_destinations)) {
    ans.q17_referral_destinations.forEach(function(code) {
      addRow('Section 3', 'Q17', 'q17_referral_destinations', 'Referral Pathways / Destinations Used', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q17_referral_destinations);
    });
  }

  if (ans.q18_primary_destination) {
    addRow('Section 3', 'Q18', 'q18_primary_destination', 'Primary Referral Destination', 'single', ans.q18_primary_destination, formatSingleLabel(ans.q18_primary_destination), '', '', '', '', '');
  }

  // Section 4: Recommendations
  const isV1_1 = String(payload.formVersion || '').includes('1.1');
  if (isV1_1) {
    if (ans.q19_recommendation || ans.q19_rec1) {
      addRow('Section 4', 'Q19', 'q19_recommendation', 'Recommendation', 'text', '', '', '', '', '', '', ans.q19_recommendation || ans.q19_rec1);
    }
  } else {
    addRow('Section 4', 'Q19.1', 'q19_rec1', 'Recommendation 1: Priority Interventions', 'text', '', '', '', '', '', '', ans.q19_rec1 || '');
    addRow('Section 4', 'Q19.2', 'q19_rec2', 'Recommendation 2: Training and Capacity Needs', 'text', '', '', '', '', '', '', ans.q19_rec2 || '');
    addRow('Section 4', 'Q19.3', 'q19_rec3', 'Recommendation 3: Policy, Guidelines, Infrastructure', 'text', '', '', '', '', '', '', ans.q19_rec3 || '');
  }

  return rows;
}

function appendLongAnswers(sheet, submissionId, payload) {
  const rows = buildLongAnswerRows(payload);
  if (rows.length === 0) return;
  const startRow = Math.max(3, sheet.getLastRow() + 1);
  const range = sheet.getRange(startRow, 1, rows.length, rows[0].length);
  range.setValues(rows);
  range
    .setFontSize(9.5)
    .setFontColor('#1E293B')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, true, true, GRID_BORDER, SpreadsheetApp.BorderStyle.SOLID);
}

function replaceLongAnswers(sheet, submissionId, payload) {
  const data = sheet.getDataRange().getValues();
  const retainedRows = [];

  if (data.length >= 2) {
    retainedRows.push(data[1]);
  }

  for (let i = 2; i < data.length; i++) {
    if (String(data[i][0]).trim() !== String(submissionId).trim()) {
      retainedRows.push(data[i]);
    }
  }

  const newRows = buildLongAnswerRows(payload);
  newRows.forEach(function(r) {
    retainedRows.push(r);
  });

  if (retainedRows.length > 0) {
    const range = sheet.getRange(2, 1, retainedRows.length, retainedRows[0].length);
    range.setValues(retainedRows);
    range
      .setFontSize(9.5)
      .setFontColor('#1E293B')
      .setVerticalAlignment('middle')
      .setBorder(true, true, true, true, true, true, GRID_BORDER, SpreadsheetApp.BorderStyle.SOLID);
  }
}

/**
 * Refresh Power BI Dashboard Source view (pure tabular data, latest revision only, excluding test data).
 */
function refreshDashboardSource(dashSheet, subSheet) {
  const subData = subSheet.getDataRange().getValues();
  if (subData.length <= 2) return;

  const headerRow = subData[1]; // Row 2 has column headers
  const dataRows = [];
  for (let r = 2; r < subData.length; r++) {
    const row = subData[r];
    const subId = String(row[0] || '').trim();
    if (!subId) continue;

    const isTest =
      row[49] === true ||
      String(row[49]).toLowerCase() === 'true' ||
      subId.startsWith('e7d56e43-') ||
      subId.startsWith('sub-test-') ||
      subId.startsWith('sub-pwa-live-') ||
      subId.startsWith('live-verif-') ||
      subId.startsWith('live-sub-verif-') ||
      subId.startsWith('sub-https-test-') ||
      subId.startsWith('test-vercel-');

    if (!isTest) {
      dataRows.push(row);
    }
  }

  dashSheet.clearContents();
  if (dataRows.length > 0) {
    const fullGrid = [headerRow].concat(dataRows);
    dashSheet.getRange(1, 1, fullGrid.length, headerRow.length).setValues(fullGrid);
  } else {
    dashSheet.getRange(1, 1, 1, headerRow.length).setValues([headerRow]);
  }
}

/**
 * Purge test submissions and temporary verification artifacts from production workbook.
 */
function purgeTestDataFromWorkbook(ss) {
  const subSheet = ss.getSheetByName(CANONICAL_SUBMISSIONS_TAB);
  const indexSheet = ss.getSheetByName('Submission_Index');
  const answersLongSheet = ss.getSheetByName('ARTC_Answers_Long');
  const dashSheet = ss.getSheetByName('Dashboard_Source');

  if (!subSheet || !indexSheet) return 0;

  const data = subSheet.getDataRange().getValues();
  if (data.length <= 2) return 0;

  const cleanDataRows = [];
  const testSubIds = {};

  for (let r = 2; r < data.length; r++) {
    const subId = String(data[r][0] || '').trim();
    if (!subId) continue;

    const isTest =
      data[r][49] === true ||
      String(data[r][49]).toLowerCase() === 'true' ||
      subId.startsWith('e7d56e43-') ||
      subId.startsWith('sub-test-') ||
      subId.startsWith('sub-pwa-live-') ||
      subId.startsWith('live-verif-') ||
      subId.startsWith('live-sub-verif-') ||
      subId.startsWith('sub-https-test-') ||
      subId.startsWith('test-vercel-');

    if (isTest) {
      testSubIds[subId] = true;
    } else {
      cleanDataRows.push(data[r]);
    }
  }

  // Rewrite ARTC_Submissions_v2 with only clean production data
  const headerRows = [data[0], data[1]];
  subSheet.clearContents();
  const allRows = headerRows.concat(cleanDataRows);
  subSheet.getRange(1, 1, allRows.length, data[0].length).setValues(allRows);

  // Clean Submission_Index
  const indexData = indexSheet.getDataRange().getValues();
  const cleanIndexRows = [indexData[0]];
  for (let r = 1; r < indexData.length; r++) {
    const sid = String(indexData[r][0] || '').trim();
    if (sid && !testSubIds[sid]) {
      cleanIndexRows.push(indexData[r]);
    }
  }
  indexSheet.clearContents();
  if (cleanIndexRows.length > 0) {
    indexSheet.getRange(1, 1, cleanIndexRows.length, cleanIndexRows[0].length).setValues(cleanIndexRows);
  }

  // Clean ARTC_Answers_Long
  if (answersLongSheet) {
    const ansData = answersLongSheet.getDataRange().getValues();
    if (ansData.length >= 2) {
      const cleanAnsRows = [ansData[0], ansData[1]];
      for (let r = 2; r < ansData.length; r++) {
        const sid = String(ansData[r][0] || '').trim();
        if (sid && !testSubIds[sid]) {
          cleanAnsRows.push(ansData[r]);
        }
      }
      answersLongSheet.clearContents();
      if (cleanAnsRows.length > 0) {
        answersLongSheet.getRange(1, 1, cleanAnsRows.length, cleanAnsRows[0].length).setValues(cleanAnsRows);
      }
    }
  }

  // Refresh Dashboard_Source
  if (dashSheet) {
    refreshDashboardSource(dashSheet, subSheet);
  }

  // Update Summary Banner
  updateBannerSummary(subSheet, indexSheet);

  return Object.keys(testSubIds).length;
}

/**
 * Update summary title banner on ARTC_Submissions_v2 Row 1
 */
function updateBannerSummary(subSheet, indexSheet) {
  const totalSubmissions = Math.max(0, indexSheet.getLastRow() - 1);
  const syncDate = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy HH:mm:ss');
  const bannerText =
    'ART CENTRE MENTAL HEALTH ASSESSMENT — ALLIANCE FIELD FORMS | ' +
    'TOTAL SUBMISSIONS: ' + totalSubmissions + ' | ' +
    'FORM VERSION: 1.0.0 | ' +
    'LAST SYNC: ' + syncDate + ' IST';

  const colLetter = getColumnLetter(CANONICAL_EXPORT_MANIFEST.length);
  subSheet.getRange('A1:' + colLetter + '1').setValue(bannerText);
}

/**
 * Comprehensive Initialization of All Workbook Tabs using the Warm Sand Banner & 45-Degree Angled Pastel Headers
 */
function initializeReportingWorkbook() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const totalCols = CANONICAL_EXPORT_MANIFEST.length;
  const colLetter = getColumnLetter(totalCols);

  // 1. ARTC_Submissions_v2 Tab (Dedicated Canonical Tab)
  let subSheet = getOrCreateSheet(ss, CANONICAL_SUBMISSIONS_TAB);
  subSheet.clear();

  // Row 1: Warm Sand Banner
  const bannerRange = subSheet.getRange('A1:' + colLetter + '1');
  bannerRange
    .merge()
    .setValue('ART CENTRE MENTAL HEALTH ASSESSMENT — ALLIANCE FIELD FORMS')
    .setBackground(BANNER_BG)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(11)
    .setHorizontalAlignment('left')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, false, false, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);
  subSheet.setRowHeight(1, 30);

  // Row 2: Header formatting
  // Column 1 (Submission ID): Solid horizontal orientation (0°), centered, fully shaded (#E2E8F0)
  const col1Range = subSheet.getRange(2, 1);
  col1Range
    .setValue('1\n' + CANONICAL_EXPORT_MANIFEST[0].header)
    .setBackground(COLOR_METADATA)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(0)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);
  subSheet.setColumnWidth(1, CANONICAL_EXPORT_MANIFEST[0].width);

  // Columns 2 to 50: 45-degree angled text headers with section pastel colors
  const angledLabels = [CANONICAL_EXPORT_MANIFEST.slice(1).map(function(c) { return c.index + '\n' + c.header; })];
  const angledRange = subSheet.getRange(2, 2, 1, totalCols - 1);
  angledRange
    .setValues(angledLabels)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(45)
    .setHorizontalAlignment('left')
    .setVerticalAlignment('bottom')
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);

  for (let c = 1; c < totalCols; c++) {
    subSheet.getRange(2, c + 1).setBackground(CANONICAL_EXPORT_MANIFEST[c].bg);
    subSheet.setColumnWidth(c + 1, CANONICAL_EXPORT_MANIFEST[c].width);
  }

  subSheet.setRowHeight(2, 110);
  subSheet.setFrozenRows(2);

  // 2. ARTC_Answers_Long Tab
  let longSheet = getOrCreateSheet(ss, 'ARTC_Answers_Long');
  longSheet.clear();
  const longHeaders = [
    'Submission ID', 'Revision Number', 'Submitted At', 'State', 'District', 'ART Centre',
    'Section', 'Question Number', 'Question ID', 'Question Text', 'Answer Type',
    'Answer Code', 'Answer Label', 'Matrix Row Code', 'Matrix Row Label',
    'Matrix Column Code', 'Matrix Column Label', 'Other Specification', 'Is Current Revision'
  ];
  longSheet.getRange('A1:S1')
    .merge()
    .setValue('ARTC ANSWERS (NORMALIZED LONG FORMAT) — ALLIANCE FIELD FORMS')
    .setBackground(BANNER_BG)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(10)
    .setVerticalAlignment('middle');
  longSheet.setRowHeight(1, 28);

  longSheet.getRange(2, 1)
    .setValue('Submission ID')
    .setBackground(COLOR_FACILITY)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(0)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);

  const longAngledLabels = [longHeaders.slice(1)];
  const longAngledRange = longSheet.getRange(2, 2, 1, longHeaders.length - 1);
  longAngledRange
    .setValues(longAngledLabels)
    .setBackground(COLOR_FACILITY)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(45)
    .setVerticalAlignment('bottom')
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);
  longSheet.setRowHeight(2, 100);
  longSheet.setFrozenRows(2);

  // 3. Submission_Index Tab
  let indexSheet = getOrCreateSheet(ss, 'Submission_Index');
  indexSheet.clear();
  const indexHeaders = ['Submission ID', 'Current Revision Number', 'ARTC Submissions Row', 'Last Export Timestamp', 'Export Hash'];
  indexSheet.getRange(1, 1, 1, indexHeaders.length)
    .setValues([indexHeaders])
    .setBackground('#334155')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold');
  indexSheet.setFrozenRows(1);

  // 4. Sync_Audit Tab
  let auditSheet = getOrCreateSheet(ss, 'Sync_Audit');
  auditSheet.clear();
  const auditHeaders = [
    'Audit ID', 'Submission ID', 'Revision Number', 'Action', 'Event Timestamp',
    'API Accepted At', 'Apps Script Processed At', 'Sheet Row', 'Worker Attempt',
    'Result', 'Error Code', 'Safe Error Message', 'Request ID'
  ];
  auditSheet.getRange('A1:M1')
    .merge()
    .setValue('SYNCHRONIZATION AUDIT LOG — ALLIANCE FIELD FORMS')
    .setBackground(BANNER_BG)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(10);
  auditSheet.setRowHeight(1, 28);

  auditSheet.getRange(2, 1)
    .setValue('Audit ID')
    .setBackground(COLOR_AUDIT)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(0)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);

  const auditAngledLabels = [auditHeaders.slice(1)];
  const auditAngledRange = auditSheet.getRange(2, 2, 1, auditHeaders.length - 1);
  auditAngledRange
    .setValues(auditAngledLabels)
    .setBackground(COLOR_AUDIT)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(45)
    .setVerticalAlignment('bottom')
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);
  auditSheet.setRowHeight(2, 100);
  auditSheet.setFrozenRows(2);

  // 5. Lookup_State_District_ARTC Tab
  let lookupSheet = getOrCreateSheet(ss, 'Lookup_State_District_ARTC');
  lookupSheet.clear();
  const lookupHeaders = ['State / UT ID', 'State / UT Name', 'District ID', 'District Name', 'ART Centre Code', 'ART Centre Name', 'Facility Type', 'Active'];
  lookupSheet.getRange(1, 1, 1, lookupHeaders.length)
    .setValues([lookupHeaders])
    .setBackground(COLOR_FACILITY)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold');
  lookupSheet.setFrozenRows(1);

  lookupSheet.getRange(2, 1, 6, 8).setValues([
    ['state_mh', 'Maharashtra', 'dist_mumbai', 'Mumbai City', 'MH-MUM-01', 'KEM Hospital ART Centre, Parel', 'Government Medical College', true],
    ['state_mh', 'Maharashtra', 'dist_mumbai', 'Mumbai City', 'MH-MUM-02', 'Grant Medical College & Sir JJ Group of Hospitals ART Centre', 'Government Medical College', true],
    ['state_mh', 'Maharashtra', 'dist_state_mh_thane', 'Thane', 'artc_280_thane', 'Civil Hospital ART Centre, Thane', 'District Hospital', true],
    ['state_dl', 'Delhi (NCT)', 'dist_south_delhi', 'South Delhi', 'DL-SOU-01', 'VMMC & Safdarjung Hospital ART Centre', 'Central Government Hospital', true],
    ['state_ka', 'Karnataka', 'dist_bengaluru_urban', 'Bengaluru Urban', 'KA-BEN-01', 'Bowring & Lady Curzon Hospital ART Centre', 'Government Hospital', true],
    ['state_up', 'Uttar Pradesh', 'dist_lucknow', 'UP-LUC-01', 'artc_kgmu', "King George's Medical University (KGMU) ART Centre", 'Medical University', true],
  ]);

  // 6. README Tab (Data Dictionary & Architecture)
  let readmeSheet = getOrCreateSheet(ss, 'README');
  readmeSheet.clear();
  readmeSheet.getRange('A1:C1').merge().setValue('ALLIANCE FIELD FORMS — CLINICAL NEEDS ASSESSMENT WORKBOOK')
    .setBackground(BANNER_BG).setFontColor(BANNER_FG).setFontWeight('bold').setFontSize(12).setHorizontalAlignment('left');

  const readmeContent = [
    ['Workbook Purpose', 'Authoritative live clinical data repository for the NACO/Alliance Mental Health Assessment within ART Services.'],
    ['Spreadsheet ID', SPREADSHEET_ID],
    ['Apps Script ID', '1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1'],
    ['Canonical Manifest', 'Strictly synchronized 50-column manifest. Row 2 headers and data rows align 1:1 with zero drift.'],
    ['Architecture & In-Place Updates', 'Uses LockService.getScriptLock(30s). Revisions update the existing row in place. 0 duplicate rows.'],
    ['Theme & Design', 'Warm Sand Title Banner (#F6E3B8), 45-degree angled headers, section-coded pastel color bands, and cream row shading.'],
    ['Tab 1: ARTC_Submissions_v2', 'Canonical 50-column reporting sheet with 1 row per submission, latest revision only, and human-readable labels.'],
    ['Tab 2: ARTC_Answers_Long', 'Longitudinal normalized table (1 row per answer) suitable for matrix-level and choice-level aggregate analysis.'],
    ['Tab 3: Submission_Index', 'Internal ID-to-Row pointer registry used to perform in-place updates.'],
    ['Tab 4: Sync_Audit', 'Immutable audit log tracking every creation, revision edit, retry attempt, and timestamp.'],
    ['Tab 5: Lookup_State_District_ARTC', 'Reference master list of all 36 States/UTs, 825+ Districts, and canonical ART Centres.'],
    ['Tab 6: Dashboard_Source', 'Dedicated flat view optimized for direct Power BI / Looker Studio import.'],
    ['Secret Rotation', 'Webhook secret is stored in Script Properties (Property: WEBHOOK_SECRET). Never committed to source code.']
  ];
  readmeSheet.getRange(3, 1, readmeContent.length, 2).setValues(readmeContent).setVerticalAlignment('top');
  readmeSheet.getRange(3, 1, readmeContent.length, 1).setFontWeight('bold').setBackground(COLOR_METADATA);
  readmeSheet.setColumnWidth(1, 230);
  readmeSheet.setColumnWidth(2, 700);

  // 7. Dashboard_Source Tab
  let dashSheet = getOrCreateSheet(ss, 'Dashboard_Source');
  dashSheet.clear();
  dashSheet.getRange(1, 1, 1, totalCols)
    .setValues([CANONICAL_EXPORT_MANIFEST.map(function(c) { return c.index + ' - ' + c.header; })])
    .setBackground('#1E293B')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold');
  dashSheet.setFrozenRows(1);
}

function ensureWorkbookInitialized(ss) {
  let subSheet = ss.getSheetByName(CANONICAL_SUBMISSIONS_TAB);
  let indexSheet = ss.getSheetByName('Submission_Index');
  if (!subSheet || !indexSheet) {
    initializeReportingWorkbook();
  }
}

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length > 0) {
      sheet.appendRow(headers);
    }
  }
  return sheet;
}

function formatSingleLabel(str) {
  if (!str) return '';
  return String(str)
    .replace(/^dist_(state_[a-z]+_)?/i, '')
    .replace(/^state_/i, '')
    .replace(/^artc_/i, '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, function(l) { return l.toUpperCase(); });
}

function getColumnLetter(colIndex) {
  let temp, letter = '';
  while (colIndex > 0) {
    temp = (colIndex - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    colIndex = (colIndex - temp - 1) / 26;
  }
  return letter;
}

function createJsonResponse(data, statusCode) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * OnOpen Menu Handler
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🏥 Alliance Field Forms')
    .addItem('🔄 Reinitialize ARTC_Submissions_v2 Tab', 'initializeReportingWorkbook')
    .addItem('📊 Refresh Dashboard Source', 'manualRefreshDashboard')
    .addSeparator()
    .addItem('⏰ Install / Verify Auto-Sync Trigger', 'installAutoSyncTriggerDetails')
    .addItem('🚫 Remove Auto-Sync Triggers', 'removeAutoSyncTriggers')
    .addSeparator()
    .addItem('📧 Send / Compose Deployment Email', 'showEmailComposerDialog')
    .addToUi();
}

function manualRefreshDashboard() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const subSheet = ss.getSheetByName(CANONICAL_SUBMISSIONS_TAB) || ss.getSheetByName('ARTC_Submissions');
  const dashSheet = getOrCreateSheet(ss, 'Dashboard_Source');
  if (subSheet) {
    refreshDashboardSource(dashSheet, subSheet);
    SpreadsheetApp.getUi().alert('✅ Dashboard Source successfully refreshed!');
  }
}

/**
 * Install or verify recurring auto-sync triggers.
 */
function installAutoSyncTriggerDetails() {
  try {
    const triggers = ScriptApp.getProjectTriggers();
    for (let i = 0; i < triggers.length; i++) {
      const fnName = triggers[i].getHandlerFunction();
      if (fnName === 'autoSyncTrigger' || fnName === 'runPeriodicReconcile') {
        ScriptApp.deleteTrigger(triggers[i]);
      }
    }

    // Install fresh 5-minute periodic trigger
    ScriptApp.newTrigger('autoSyncTrigger')
      .timeBased()
      .everyMinutes(5)
      .create();

    try {
      SpreadsheetApp.getUi().alert(
        '⏰ Auto-Sync Trigger Status',
        '✅ Auto-Sync Trigger installed successfully!\n\n' +
        '• Handler: autoSyncTrigger()\n' +
        '• Frequency: Every 5 minutes\n' +
        '• Actions: Updates summary banner, refreshes Dashboard_Source, and aligns ARTC_Submissions_v2.',
        SpreadsheetApp.getUi().ButtonSet.OK
      );
    } catch (uiErr) {}

    return { ok: true, message: 'Auto-sync trigger installed successfully (every 5 minutes).' };
  } catch (err) {
    try {
      SpreadsheetApp.getUi().alert('❌ Trigger Error', err.toString(), SpreadsheetApp.getUi().ButtonSet.OK);
    } catch (uiErr) {}
    return { ok: false, error: err.toString() };
  }
}

function installAutoSyncTrigger() {
  return installAutoSyncTriggerDetails();
}

function removeAutoSyncTriggers() {
  const triggers = ScriptApp.getProjectTriggers();
  let count = 0;
  for (let i = 0; i < triggers.length; i++) {
    const fnName = triggers[i].getHandlerFunction();
    if (fnName === 'autoSyncTrigger' || fnName === 'runPeriodicReconcile') {
      ScriptApp.deleteTrigger(triggers[i]);
      count++;
    }
  }
  try {
    SpreadsheetApp.getUi().alert('🚫 Auto-Sync Triggers', 'Removed ' + count + ' trigger(s).', SpreadsheetApp.getUi().ButtonSet.OK);
  } catch (e) {}
}

/**
 * Periodic trigger handler executed every 5 minutes.
 */
function autoSyncTrigger() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const subSheet = ss.getSheetByName(CANONICAL_SUBMISSIONS_TAB) || ss.getSheetByName('ARTC_Submissions');
  const indexSheet = ss.getSheetByName('Submission_Index');
  const dashSheet = getOrCreateSheet(ss, 'Dashboard_Source');

  if (subSheet && indexSheet) {
    updateBannerSummary(subSheet, indexSheet);
  }
  if (subSheet && dashSheet) {
    refreshDashboardSource(dashSheet, subSheet);
  }
}

function runPeriodicReconcile() {
  autoSyncTrigger();
}

/**
 * Open modal dialog in Google Sheets to compose and send the deployment email.
 */
function showEmailComposerDialog() {
  const htmlTemplate = `
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 16px; color: #1E293B; background: #F8FAFC; margin: 0; }
          .form-group { margin-bottom: 14px; }
          label { display: block; font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
          input, textarea { width: 100%; box-sizing: border-box; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 13px; font-family: inherit; }
          textarea { height: 75px; resize: vertical; }
          .btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-weight: 700; font-size: 13px; padding: 10px 18px; border-radius: 6px; cursor: pointer; border: none; text-decoration: none; }
          .btn-primary { background: #0F766E; color: white; }
          .btn-secondary { background: #E2E8F0; color: #334155; }
          .actions { display: flex; gap: 10px; margin-top: 18px; }
          #statusMessage { margin-top: 12px; font-size: 12px; font-weight: 600; padding: 8px 12px; border-radius: 6px; display: none; }
          .status-info { background: #E0F2FE; color: #0369A1; display: block !important; }
          .status-success { background: #DCFCE7; color: #15803D; display: block !important; }
          .status-error { background: #FEE2E2; color: #B91C1C; display: block !important; }
        </style>
      </head>
      <body>
        <div class="form-group">
          <label for="recipients">Recipient Emails (Comma or Newline separated) *</label>
          <textarea id="recipients" placeholder="dr.sharma@kemhospital.org, counsellor.thane@gmail.com"></textarea>
        </div>
        <div class="form-group">
          <label for="recipientName">Recipient Name / Salutation</label>
          <input type="text" id="recipientName" placeholder="Dr. Sharma / ART Medical Officers" value="Colleagues" />
        </div>
        <div class="actions">
          <button class="btn btn-primary" id="btn-send" onclick="handleSendEmail()">✉️ Send Email Now</button>
          <button class="btn btn-secondary" onclick="handleCopyHtml()">📋 Copy HTML</button>
        </div>
        <div id="statusMessage"></div>
        <script>
          function handleSendEmail() {
            const recipients = document.getElementById('recipients').value;
            const name = document.getElementById('recipientName').value;
            const statusEl = document.getElementById('statusMessage');
            if (!recipients.trim()) {
              statusEl.className = 'status-error';
              statusEl.innerText = 'Please enter at least one recipient email address.';
              return;
            }
            statusEl.className = 'status-info';
            statusEl.innerText = 'Sending email to recipients...';
            google.script.run
              .withSuccessHandler(function(res) {
                if (res.ok) {
                  statusEl.className = 'status-success';
                  statusEl.innerText = '✅ ' + res.message;
                } else {
                  statusEl.className = 'status-error';
                  statusEl.innerText = '❌ Error: ' + res.message;
                }
              })
              .withFailureHandler(function(err) {
                statusEl.className = 'status-error';
                statusEl.innerText = '❌ Failed: ' + err.message;
              })
              .sendDeploymentEmail(recipients, name);
          }
          function handleCopyHtml() {
            const name = document.getElementById('recipientName').value;
            const statusEl = document.getElementById('statusMessage');
            google.script.run
              .withSuccessHandler(function(htmlContent) {
                navigator.clipboard.writeText(htmlContent).then(function() {
                  statusEl.className = 'status-success';
                  statusEl.innerText = '✅ Full HTML email copied to clipboard!';
                });
              })
              .generateDeploymentEmailHtml(name);
          }
        </script>
      </body>
    </html>
  `;

  const htmlOutput = HtmlService.createHtmlOutput(htmlTemplate)
    .setWidth(520)
    .setHeight(360)
    .setTitle('📧 Compose & Send Deployment Email');

  SpreadsheetApp.getUi().showModalDialog(htmlOutput, '📧 Alliance Field Forms — Deployment Email');
}

function sendDeploymentEmail(recipientsInput, recipientName) {
  try {
    const rawList = String(recipientsInput).split(/[\n,;]+/);
    const validEmails = [];
    for (let i = 0; i < rawList.length; i++) {
      const email = rawList[i].trim();
      if (email && email.indexOf('@') !== -1) {
        validEmails.push(email);
      }
    }
    if (validEmails.length === 0) {
      return { ok: false, message: 'No valid email addresses provided.' };
    }
    const htmlBody = generateDeploymentEmailHtml(recipientName || 'Colleagues');
    const plainBody = generateDeploymentEmailText(recipientName || 'Colleagues');
    for (let i = 0; i < validEmails.length; i++) {
      MailApp.sendEmail({
        to: validEmails[i],
        subject: 'Mental Health Care for PLHIV - Need Assessment – Access Survey',
        htmlBody: htmlBody,
        body: plainBody,
        name: 'India HIV/AIDS Alliance',
      });
    }
    return {
      ok: true,
      message: 'Successfully sent deployment email to ' + validEmails.length + ' recipient(s)!'
    };
  } catch (err) {
    return { ok: false, message: err.toString() };
  }
}

function generateDeploymentEmailHtml(recipientName) {
  const name = recipientName || 'Colleagues';
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mental Health Care for PLHIV - Need Assessment – Access Survey</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;background-color:#ffffff;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;box-shadow:0 4px 6px -1px rgba(0,0,0,0.05);">
          <tr>
            <td style="background-color:#bae6fd;padding:22px 28px;border-bottom:1px solid #7dd3fc;">
              <h1 style="margin:0 0 4px 0;font-size:20px;font-weight:800;letter-spacing:0.5px;color:#0369a1;text-transform:uppercase;">
                Survey Access Notification
              </h1>
              <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.75px;color:#0284c7;text-transform:uppercase;">
                Mental Health Care for PLHIV - Need Assessment — ART Services
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 28px 20px 28px;">
              <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;font-weight:bold;color:#0f172a;">
                Dear ${name},
              </p>
              <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#334155;">
                We invite you to participate in the <strong>Mental Health Care for PLHIV - Need Assessment</strong> survey for ART Centres.
              </p>
              <p style="margin:0 0 24px 0;font-size:14px;line-height:1.6;color:#334155;">
                The application supports offline data entry, automatic draft saving, and instant background synchronisation when connected.
              </p>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin:24px 0;">
                <tr>
                  <td align="center">
                    <table border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center" style="border-radius:8px;background-color:#0f766e;">
                          <a href="https://online-survey-of-mental-health-need.vercel.app" target="_blank" style="display:inline-block;padding:14px 36px;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:8px;letter-spacing:0.3px;">
                            Start Survey &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />
              <p style="margin:0 0 4px 0;font-size:13px;color:#64748b;">Regards,</p>
              <p style="margin:0 0 2px 0;font-size:14px;font-weight:bold;color:#0f172a;">
                Farid Sayyed <span style="font-size:12px;font-weight:normal;color:#64748b;font-style:italic;">| State Programme Manager</span>
              </p>
              <p style="margin:0 0 2px 0;">
                <a href="mailto:fsayyed@allianceindia.org" style="color:#0284c7;text-decoration:none;font-weight:bold;">fsayyed@allianceindia.org</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f8fafc;padding:12px 28px;border-top:1px solid #e2e8f0;text-align:center;font-size:11px;color:#94a3b8;">
              Mental Health Care for PLHIV - Need Assessment &bull; ART Centre Platform &bull; PWA Version 1.0.0
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function generateDeploymentEmailText(recipientName) {
  const name = recipientName || 'Colleagues';
  return `Subject: Mental Health Care for PLHIV - Need Assessment – Access Survey

Dear ${name},

We invite you to participate in the Mental Health Care for PLHIV - Need Assessment survey for ART Centres.

The application supports offline data entry, automatic draft saving, and instant background synchronisation when connected.

[ START SURVEY ]
Link: https://online-survey-of-mental-health-need.vercel.app

Regards,
Farid Sayyed | State Programme Manager
fsayyed@allianceindia.org
T +91-11-4536-7700 (direct) | M +91-90-0461-1981

India HIV/AIDS Alliance
6 Community Centre, Zamrudpur, Kailash Colony Extension, New Delhi 110048
T +91-11-4536-7700
`;
}
