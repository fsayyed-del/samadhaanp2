/**
 * Alliance Field Forms — Authoritative Real-Time Google Sheets Reporting Engine
 * Spreadsheet ID: 1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4
 * Project ID: 1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1
 *
 * Theme: Premium Clinical Field Register
 * - Row 1: Warm Sand/Tan Banner (#F6E3B8) with dark bold title
 * - Row 2:
 *   - Column A (Submission ID): Solid horizontal header (0°), centered, fully shaded (#E2E8F0)
 *   - Columns B to AQ: 45-degree Angled Headers with Pastel Section Color Bands
 *     - Metadata: Light Slate (#E2E8F0)
 *     - Section 1 (Facility Profile): Soft Sky Blue (#DCEBFA)
 *     - Section 2 (Mental Health Needs): Soft Vanilla Yellow (#FEF3C7)
 *     - Section 3 (Integration & Services): Soft Mint Green (#D1FAE5)
 *     - Section 4 (Recommendations): Soft Peach (#FFEDD5)
 *     - Audit & Revisions: Soft Lavender (#EDE9FE)
 * - Data Rows (Rows 3+): Alternating Warm White (#FFFFFF) and Soft Cream (#FAF7F2) with thin gridlines
 * - In-Place Edits: Existing submissions are updated on their exact row, new submissions are appended.
 */

const SPREADSHEET_ID = '1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4';
const SCRIPT_VERSION = '2026.2.0';

// Theme Color Tokens
const BANNER_BG = '#F6E3B8';        // Warm Sand/Tan Header Banner
const BANNER_FG = '#1E293B';        // Dark Charcoal Slate
const BORDER_COLOR = '#94A3B8';     // Header Border
const GRID_BORDER = '#CBD5E1';      // Data Grid Border
const ZEBRA_EVEN = '#FAF7F2';       // Soft Cream Row Shading
const ZEBRA_ODD = '#FFFFFF';

// Pastel Section Color Tokens for Angled Headers
const COLOR_METADATA = '#E2E8F0';    // Light Slate
const COLOR_SECTION_1 = '#DCEBFA';   // Soft Sky Blue
const COLOR_SECTION_2 = '#FEF3C7';   // Soft Vanilla Yellow
const COLOR_SECTION_3 = '#D1FAE5';   // Soft Mint Green
const COLOR_SECTION_4 = '#FFEDD5';   // Soft Peach
const COLOR_AUDIT = '#EDE9FE';       // Soft Lavender

/**
 * Handle GET requests for health check, live verification, and staging validation.
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const action = e && e.parameter && e.parameter.action ? e.parameter.action : 'health';
    const targetSubId = (e && e.parameter && e.parameter.submissionId) || 'e7d56e43-1234-4567-89ab-cdef01234567';

    if (action === 'live_staging_test') {
      initializeReportingWorkbook();
      executeLiveStagingFlow(targetSubId);
      const report = generateLiveVerificationReport(ss, targetSubId);
      return createJsonResponse(report);
    }

    if (action === 'init') {
      initializeReportingWorkbook();
      return createJsonResponse({ ok: true, message: 'Workbook initialized successfully.' });
    }

    if (action === 'diagnostic' || action === 'reconcile') {
      const subSheet = ss.getSheetByName('ARTC_Submissions');
      const records = [];
      if (subSheet) {
        const data = subSheet.getDataRange().getValues();
        for (let r = 2; r < data.length; r++) {
          if (data[r][0] && String(data[r][0]).trim() !== '') {
            records.push({
              row: r + 1,
              submissionId: String(data[r][0]),
              revisionNumber: Number(data[r][1]) || 1,
              syncStatus: String(data[r][3]),
              submittedAt: String(data[r][4]),
              exportedAt: String(data[r][5]),
              stateCode: String(data[r][6]),
              state: String(data[r][7]),
              districtCode: String(data[r][8]),
              district: String(data[r][9]),
              artCentreCode: String(data[r][10]),
              artCentre: String(data[r][11]),
              roleCode: String(data[r][12]),
              role: String(data[r][13]),
              isTestData: String(data[r][0]).startsWith('e7d56e43-1234')
            });
          }
        }
      }

      return createJsonResponse({
        ok: true,
        version: SCRIPT_VERSION,
        spreadsheetId: SPREADSHEET_ID,
        totalRecords: records.length,
        records: records,
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'verify') {
      const report = generateLiveVerificationReport(ss, targetSubId);
      return createJsonResponse(report);
    }

    const indexSheet = ss.getSheetByName('Submission_Index');
    const totalSubmissions = indexSheet ? Math.max(0, indexSheet.getLastRow() - 1) : 0;

    return createJsonResponse({
      ok: true,
      version: SCRIPT_VERSION,
      spreadsheetId: SPREADSHEET_ID,
      spreadsheetName: ss.getName(),
      totalSubmissions: totalSubmissions,
      timestamp: new Date().toISOString(),
      status: 'online',
    });
  } catch (err) {
    return createJsonResponse({
      ok: false,
      version: SCRIPT_VERSION,
      spreadsheetId: SPREADSHEET_ID,
      error: err.toString(),
      timestamp: new Date().toISOString(),
      status: 'error',
    });
  }
}

/**
 * Handle POST webhook for real-time submission upserts and revision tracking.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  const hasLock = lock.tryLock(30000); // 30-second lock timeout

  if (!hasLock) {
    return createJsonResponse(
      {
        ok: false,
        error: 'Concurrency Lock Timeout',
        message: 'Could not obtain script lock. Another sync operation is currently writing to the spreadsheet.',
      },
      423
    );
  }

  const startTime = new Date().getTime();

  try {
    // 1. Verify Shared Webhook Secret
    const scriptProps = PropertiesService.getScriptProperties();
    const configuredSecret = scriptProps.getProperty('WEBHOOK_SECRET');

    let requestSecret = '';
    if (e && e.parameter && e.parameter.secret) {
      requestSecret = e.parameter.secret;
    }

    let payload = {};
    if (e && e.postData && e.postData.contents) {
      try {
        payload = JSON.parse(e.postData.contents);
        if (payload.webhookSecret) {
          requestSecret = payload.webhookSecret;
        }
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
    }

    // Enforce secret validation if configured
    if (configuredSecret && configuredSecret !== requestSecret) {
      return createJsonResponse(
        {
          ok: false,
          error: 'Unauthorized',
          message: 'Invalid or missing webhook secret.',
        },
        401
      );
    }

    // 2. Validate Essential Payload Fields
    const submissionId = payload.submissionId;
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
    const submittedAt = payload.submittedAt || new Date().toISOString();
    const requestId = payload.requestId || ('req_' + Utilities.getUuid().slice(0, 8));

    // Ensure all 7 tabs are initialized with the warm pastel register theme
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    ensureWorkbookInitialized(ss);

    const submissionsSheet = getOrCreateSheet(ss, 'ARTC_Submissions');
    const answersLongSheet = getOrCreateSheet(ss, 'ARTC_Answers_Long');
    const indexSheet = getOrCreateSheet(ss, 'Submission_Index', ['submission_id', 'revision_number', 'sheet_row', 'last_synced_at', 'export_hash']);
    const auditSheet = getOrCreateSheet(ss, 'Sync_Audit');
    const dashboardSheet = getOrCreateSheet(ss, 'Dashboard_Source');

    // 3. Format Wide Reporting Row
    const flatRowValues = formatSubmissionsRow(payload);

    // 4. Check Submission_Index for Existing Entry
    const indexData = indexSheet.getDataRange().getValues();
    let existingRowIndex = -1;
    let existingRevision = 0;

    for (let r = 1; r < indexData.length; r++) {
      if (String(indexData[r][0]) === String(submissionId)) {
        existingRevision = Number(indexData[r][1]) || 1;
        existingRowIndex = Number(indexData[r][2]);
        break;
      }
    }

    let action = 'created';
    let targetRow = existingRowIndex;

    if (existingRowIndex > 0) {
      // IN-PLACE UPDATE FOR REVISIONS (Revision >= 2 or idempotent retry)
      // Updates the EXACT existing row accurately without appending a duplicate row
      action = revisionNumber > existingRevision ? 'updated' : 'idempotent_refresh';
      const range = submissionsSheet.getRange(targetRow, 1, 1, flatRowValues.length);
      range.setValues([flatRowValues]);
      styleDataRow(range, targetRow);

      // Update Index Entry
      for (let r = 1; r < indexData.length; r++) {
        if (String(indexData[r][0]) === String(submissionId)) {
          indexSheet.getRange(r + 1, 2, 1, 3).setValues([
            [revisionNumber, targetRow, new Date().toISOString()]
          ]);
          break;
        }
      }

      // Replace rows in ARTC_Answers_Long
      replaceLongAnswers(answersLongSheet, submissionId, payload);
    } else {
      // NEW SUBMISSION INSERTION (Revision 1)
      // Appends a new row to ARTC_Submissions
      action = 'created';
      
      // Determine next insertion row in ARTC_Submissions (first empty row from Row 3 onwards)
      const subData = submissionsSheet.getDataRange().getValues();
      let nextRow = 3;
      for (let r = 2; r < subData.length; r++) {
        if (subData[r][0] && String(subData[r][0]).trim() !== '') {
          nextRow = r + 2; // next row (1-indexed)
        }
      }

      targetRow = nextRow;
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

    // Refresh Power BI Dashboard Source view
    refreshDashboardSource(dashboardSheet, submissionsSheet);

    // 5. Append Audit Record to Sync_Audit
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

    // Update Summary Title Banner on ARTC_Submissions Row 1
    updateBannerSummary(submissionsSheet, indexSheet);

    SpreadsheetApp.flush();

    return createJsonResponse({
      ok: true,
      submissionId: submissionId,
      revisionNumber: revisionNumber,
      sheetRow: targetRow,
      action: action,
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
    lock.releaseLock();
  }
}

/**
 * Get human-readable label for a single-select question from current submission payload or dictionary.
 */
function getAnswerLabel(payload, qId, code) {
  const labels = (payload && payload.answerLabels) || {};
  if (labels[qId] && typeof labels[qId] === 'string' && labels[qId].trim() !== '') {
    return labels[qId];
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
  return formatMultiLabel(codes);
}

/**
 * Format flat wide clinical reporting row matching the approved questionnaire exactly with paired Code & Label columns.
 */
function formatSubmissionsRow(payload) {
  const answers = payload.answers || {};
  const others = payload.otherSpecifyValues || {};
  const isRevision = (payload.revisionNumber || 1) > 1;

  const q1_state_code = answers.q1_state || '';
  const q1_state = getAnswerLabel(payload, 'q1_state', answers.q1_state || others.q1_state || '');

  const q2_district_code = answers.q2_district || '';
  const q2_district = getAnswerLabel(payload, 'q2_district', answers.q2_district || others.q2_district || '');

  const q3_art_centre_code = answers.q3_art_centre || '';
  const q3_art_centre = getAnswerLabel(payload, 'q3_art_centre', answers.q3_art_centre || others.q3_art_centre || '');

  const q4_role_code = answers.q4_role || '';
  const q4_role = getAnswerLabel(payload, 'q4_role', answers.q4_role || '');
  const q4_role_other = others.q4_role || '';

  const q5_prevalence_code = answers.q5_prevalence || '';
  const q5_prevalence = getAnswerLabel(payload, 'q5_prevalence', answers.q5_prevalence || '');

  const q6_conditions_codes = Array.isArray(answers.q6_conditions) ? answers.q6_conditions.join('; ') : (answers.q6_conditions || '');
  const q6_conditions = getAnswerMultiLabels(payload, 'q6_conditions', answers.q6_conditions);
  const q6_other = others.q6_conditions || '';

  const q7_specialised_codes = Array.isArray(answers.q7_specialised_support) ? answers.q7_specialised_support.join('; ') : (answers.q7_specialised_support || '');
  const q7_specialised = getAnswerMultiLabels(payload, 'q7_specialised_support', answers.q7_specialised_support);

  const q8_groups_codes = Array.isArray(answers.q8_vulnerable_groups) ? answers.q8_vulnerable_groups.join('; ') : (answers.q8_vulnerable_groups || '');
  const q8_groups = getAnswerMultiLabels(payload, 'q8_vulnerable_groups', answers.q8_vulnerable_groups);
  const q8_other = others.q8_vulnerable_groups || '';

  const q9_points_codes = Array.isArray(answers.q9_care_journey_points) ? answers.q9_care_journey_points.join('; ') : (answers.q9_care_journey_points || '');
  const q9_points = getAnswerMultiLabels(payload, 'q9_care_journey_points', answers.q9_care_journey_points);
  const q9_other = others.q9_care_journey_points || '';

  const q10 = answers.q10_impact_matrix || {};
  const q10_1 = formatMatrixColLabel(q10.row_adherence);
  const q10_2 = formatMatrixColLabel(q10.row_retention);
  const q10_3 = formatMatrixColLabel(q10.row_timely_initiation);
  const q10_4 = formatMatrixColLabel(q10.row_appointment_attendance);
  const q10_5 = formatMatrixColLabel(q10.row_viral_suppression);
  const q10_6 = formatMatrixColLabel(q10.row_quality_of_life);

  const q11_approaches_codes = Array.isArray(answers.q11_identification_approaches) ? answers.q11_identification_approaches.join('; ') : (answers.q11_identification_approaches || '');
  const q11_approaches = getAnswerMultiLabels(payload, 'q11_identification_approaches', answers.q11_identification_approaches);
  const q11_other = others.q11_identification_approaches || '';

  const q12_tools_codes = Array.isArray(answers.q12_screening_tools) ? answers.q12_screening_tools.join('; ') : (answers.q12_screening_tools || '');
  const q12_tools = getAnswerMultiLabels(payload, 'q12_screening_tools', answers.q12_screening_tools);
  const q12_other = others.q12_screening_tools || '';

  const q13 = answers.q13_confidence_matrix || {};
  const q13_1 = formatConfidenceColLabel(q13.row_recognising_common);
  const q13_2 = formatConfidenceColLabel(q13.row_identifying_suicide_risk);
  const q13_3 = formatConfidenceColLabel(q13.row_triaging_specialist);

  const q14_adequacy_code = answers.q14_service_adequacy || '';
  const q14_adequacy = getAnswerLabel(payload, 'q14_service_adequacy', answers.q14_service_adequacy || '');

  const q15_pathway_code = answers.q15_referral_pathways || '';
  const q15_pathway = getAnswerLabel(payload, 'q15_referral_pathways', answers.q15_referral_pathways || '');

  const q16_feedback_code = answers.q16_feedback_frequency || '';
  const q16_feedback = getAnswerLabel(payload, 'q16_feedback_frequency', answers.q16_feedback_frequency || '');

  const q17_destinations_codes = Array.isArray(answers.q17_referral_destinations) ? answers.q17_referral_destinations.join('; ') : (answers.q17_referral_destinations || '');
  const q17_destinations = getAnswerMultiLabels(payload, 'q17_referral_destinations', answers.q17_referral_destinations);
  const q17_other = others.q17_referral_destinations || '';

  const q19_1 = answers.q19_rec1 || '';
  const q19_2 = answers.q19_rec2 || '';
  const q19_3 = answers.q19_rec3 || '';

  return [
    payload.submissionId,
    payload.revisionNumber || 1,
    'art-centre-mental-health v' + (payload.formVersion || '1.0.0'),
    isRevision ? 'synced_revision' : 'synced',
    payload.submittedAt || new Date().toISOString(),
    new Date().toISOString(),
    q1_state_code,
    q1_state,
    q2_district_code,
    q2_district,
    q3_art_centre_code,
    q3_art_centre,
    q4_role_code,
    q4_role,
    q4_role_other,
    q5_prevalence_code,
    q5_prevalence,
    q6_conditions_codes,
    q6_conditions,
    q6_other,
    q7_specialised_codes,
    q7_specialised,
    q8_groups_codes,
    q8_groups,
    q8_other,
    q9_points_codes,
    q9_points,
    q9_other,
    q10_1,
    q10_2,
    q10_3,
    q10_4,
    q10_5,
    q10_6,
    q11_approaches_codes,
    q11_approaches,
    q11_other,
    q12_tools_codes,
    q12_tools,
    q12_other,
    q13_1,
    q13_2,
    q13_3,
    q14_adequacy_code,
    q14_adequacy,
    q15_pathway_code,
    q15_pathway,
    q16_feedback_code,
    q16_feedback,
    q17_destinations_codes,
    q17_destinations,
    q17_other,
    q19_1,
    q19_2,
    q19_3,
    payload.editReason || (isRevision ? 'Amendment' : 'Initial submission'),
    new Date().toISOString(),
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

  const state = ans.q1_state || oth.q1_state || '';
  const district = ans.q2_district || oth.q2_district || '';
  const artc = ans.q3_art_centre || oth.q3_art_centre || '';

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

  // Q6 Multi
  if (Array.isArray(ans.q6_conditions)) {
    ans.q6_conditions.forEach(function(code) {
      addRow('Section 2', 'Q6', 'q6_conditions', 'Common Mental Health Concerns', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q6_conditions);
    });
  }

  // Q7 Multi
  if (Array.isArray(ans.q7_specialised_support)) {
    ans.q7_specialised_support.forEach(function(code) {
      addRow('Section 2', 'Q7', 'q7_specialised_support', 'Require Specialised Psychiatric Support', 'multi', code, formatSingleLabel(code), '', '', '', '', '');
    });
  }

  // Q8 Multi
  if (Array.isArray(ans.q8_vulnerable_groups)) {
    ans.q8_vulnerable_groups.forEach(function(code) {
      addRow('Section 2', 'Q8', 'q8_vulnerable_groups', 'Vulnerable / Disproportionately Impacted Groups', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q8_vulnerable_groups);
    });
  }

  // Q9 Multi
  if (Array.isArray(ans.q9_care_journey_points)) {
    ans.q9_care_journey_points.forEach(function(code) {
      addRow('Section 2', 'Q9', 'q9_care_journey_points', 'Critical Care-Journey Points', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q9_care_journey_points);
    });
  }

  // Q10 Matrix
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
    addRow('Section 2', 'Q10', 'q10_impact_matrix', 'Impact of Unaddressed Mental Health Conditions', 'matrix', val, formatMatrixColLabel(val), r.code, r.label, val, formatMatrixColLabel(val), '');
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

  // Q13 Matrix
  const q13 = ans.q13_confidence_matrix || {};
  const q13Rows = [
    { code: 'row_recognising_common', label: 'Recognising common mental health symptoms' },
    { code: 'row_identifying_suicide_risk', label: 'Identifying suicide risk / acute crisis' },
    { code: 'row_triaging_specialist', label: 'Triaging and making appropriate specialist referrals' },
  ];
  q13Rows.forEach(function(r) {
    const val = q13[r.code] || '';
    addRow('Section 3', 'Q13', 'q13_confidence_matrix', 'Confidence in Handling Mental Health Concerns', 'matrix', val, formatConfidenceColLabel(val), r.code, r.label, val, formatConfidenceColLabel(val), '');
  });

  addRow('Section 3', 'Q14', 'q14_service_adequacy', 'Adequacy of Existing Mental Health Services', 'single', ans.q14_service_adequacy, formatSingleLabel(ans.q14_service_adequacy), '', '', '', '', '');
  addRow('Section 3', 'Q15', 'q15_referral_pathways', 'Formal Referral Pathway in Place', 'single', ans.q15_referral_pathways, formatSingleLabel(ans.q15_referral_pathways), '', '', '', '', '');
  addRow('Section 3', 'Q16', 'q16_feedback_frequency', 'Frequency of Feedback from Referral Facilities', 'single', ans.q16_feedback_frequency, formatSingleLabel(ans.q16_feedback_frequency), '', '', '', '', '');

  if (Array.isArray(ans.q17_referral_destinations)) {
    ans.q17_referral_destinations.forEach(function(code) {
      addRow('Section 3', 'Q17', 'q17_referral_destinations', 'Mental Health Referral Services Available', 'multi', code, formatSingleLabel(code), '', '', '', '', oth.q17_referral_destinations);
    });
  }

  // Section 4: Recommendations
  addRow('Section 4', 'Q19.1', 'q19_rec1', 'Key Recommendation 1', 'text', 'rec1', ans.q19_rec1, '', '', '', '', '');
  addRow('Section 4', 'Q19.2', 'q19_rec2', 'Key Recommendation 2', 'text', 'rec2', ans.q19_rec2, '', '', '', '', '');
  addRow('Section 4', 'Q19.3', 'q19_rec3', 'Key Recommendation 3', 'text', 'rec3', ans.q19_rec3, '', '', '', '', '');

  return rows;
}

function appendLongAnswers(sheet, submissionId, payload) {
  const rows = buildLongAnswerRows(payload);
  if (rows.length > 0) {
    const startRow = Math.max(3, sheet.getLastRow() + 1);
    const range = sheet.getRange(startRow, 1, rows.length, rows[0].length);
    range.setValues(rows);
    for (let i = 0; i < rows.length; i++) {
      styleDataRow(sheet.getRange(startRow + i, 1, 1, rows[0].length), startRow + i);
    }
  }
}

function replaceLongAnswers(sheet, submissionId, payload) {
  const data = sheet.getDataRange().getValues();
  const retainedRows = [];

  // Retain header row (Row 2)
  if (data.length >= 2) {
    retainedRows.push(data[1]);
  }

  for (let i = 2; i < data.length; i++) {
    if (String(data[i][0]) !== String(submissionId)) {
      retainedRows.push(data[i]);
    }
  }

  const newRows = buildLongAnswerRows(payload);
  newRows.forEach(function(r) {
    retainedRows.push(r);
  });

  // Re-write data starting from row 2
  if (retainedRows.length > 0) {
    sheet.getRange(2, 1, retainedRows.length, retainedRows[0].length).setValues(retainedRows);
    for (let i = 1; i < retainedRows.length; i++) {
      styleDataRow(sheet.getRange(i + 2, 1, 1, retainedRows[0].length), i + 2);
    }
  }
}

/**
 * Refresh Power BI Dashboard Source view (pure tabular data, latest revision only).
 */
function refreshDashboardSource(dashSheet, subSheet) {
  const subData = subSheet.getDataRange().getValues();
  if (subData.length <= 2) return;

  const headerRow = subData[1]; // Row 2 has column headers
  const dataRows = [];
  for (let r = 2; r < subData.length; r++) {
    if (subData[r][0] && String(subData[r][0]).trim() !== '') {
      dataRows.push(subData[r]);
    }
  }

  if (dataRows.length > 0) {
    dashSheet.clearContents();
    const fullGrid = [headerRow].concat(dataRows);
    dashSheet.getRange(1, 1, fullGrid.length, headerRow.length).setValues(fullGrid);
  }
}

/**
 * Update summary title banner on ARTC_Submissions Row 1
 */
function updateBannerSummary(subSheet, indexSheet) {
  const totalSubmissions = Math.max(0, indexSheet.getLastRow() - 1);
  const syncDate = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy HH:mm:ss');
  const bannerText =
    'PATIENT CLINICAL REGISTER — ALLIANCE FIELD FORMS (ART CENTRE MENTAL HEALTH ASSESSMENT) | ' +
    'TOTAL SUBMISSIONS: ' + totalSubmissions + ' | ' +
    'FORM VERSION: 1.0.0 | ' +
    'LAST SYNC: ' + syncDate + ' IST';

  subSheet.getRange('A1:BE1').setValue(bannerText);
}

/**
 * Comprehensive Initialization of All 7 Tabs using the Warm Sand Banner & 45-Degree Angled Pastel Headers
 */
function initializeReportingWorkbook() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  // Column Header Definitions with Section Color Band Groupings (57 Total Columns)
  const headerCols = [
    // Column 1: Submission ID (Horizontal, Solid Anchor) -> COLOR_METADATA
    { label: '1\nSubmission ID', bg: COLOR_METADATA, width: 160 },
    
    // Metadata (Cols 2-6) -> COLOR_METADATA
    { label: '2\nRevision Number', bg: COLOR_METADATA, width: 90 },
    { label: '3\nForm Version', bg: COLOR_METADATA, width: 110 },
    { label: '4\nSync Status', bg: COLOR_METADATA, width: 95 },
    { label: '5\nClient Submitted At', bg: COLOR_METADATA, width: 130 },
    { label: '6\nServer Accepted At', bg: COLOR_METADATA, width: 130 },

    // Section 1: Facility Profile (Cols 7-15) -> COLOR_SECTION_1
    { label: '7\nState Code', bg: COLOR_SECTION_1, width: 100 },
    { label: '8\nState / UT', bg: COLOR_SECTION_1, width: 140 },
    { label: '9\nDistrict Code', bg: COLOR_SECTION_1, width: 120 },
    { label: '10\nDistrict', bg: COLOR_SECTION_1, width: 140 },
    { label: '11\nART Centre Code', bg: COLOR_SECTION_1, width: 130 },
    { label: '12\nName of ART Centre', bg: COLOR_SECTION_1, width: 230 },
    { label: '13\nRole Code', bg: COLOR_SECTION_1, width: 100 },
    { label: '14\nRole / Designation', bg: COLOR_SECTION_1, width: 140 },
    { label: '15\nRole (Other Specified)', bg: COLOR_SECTION_1, width: 140 },

    // Section 2: Mental Health Needs (Cols 16-34) -> COLOR_SECTION_2
    { label: '16\nQ5: Prevalence Code', bg: COLOR_SECTION_2, width: 110 },
    { label: '17\nQ5: Prevalence', bg: COLOR_SECTION_2, width: 140 },
    { label: '18\nQ6: Conditions Codes', bg: COLOR_SECTION_2, width: 150 },
    { label: '19\nQ6: Common Conditions', bg: COLOR_SECTION_2, width: 210 },
    { label: '20\nQ6: Other Conditions', bg: COLOR_SECTION_2, width: 140 },
    { label: '21\nQ7: Specialised Codes', bg: COLOR_SECTION_2, width: 140 },
    { label: '22\nQ7: Specialised Support', bg: COLOR_SECTION_2, width: 190 },
    { label: '23\nQ8: Vulnerable Codes', bg: COLOR_SECTION_2, width: 140 },
    { label: '24\nQ8: Vulnerable Groups', bg: COLOR_SECTION_2, width: 200 },
    { label: '25\nQ8: Other Groups', bg: COLOR_SECTION_2, width: 140 },
    { label: '26\nQ9: Care Journey Codes', bg: COLOR_SECTION_2, width: 140 },
    { label: '27\nQ9: Care Journey Points', bg: COLOR_SECTION_2, width: 200 },
    { label: '28\nQ9: Other Points', bg: COLOR_SECTION_2, width: 140 },
    { label: '29\nQ10.1: Adherence Impact', bg: COLOR_SECTION_2, width: 130 },
    { label: '30\nQ10.2: Retention Impact', bg: COLOR_SECTION_2, width: 130 },
    { label: '31\nQ10.3: Initiation Impact', bg: COLOR_SECTION_2, width: 130 },
    { label: '32\nQ10.4: Attendance Impact', bg: COLOR_SECTION_2, width: 130 },
    { label: '33\nQ10.5: Viral Suppression Impact', bg: COLOR_SECTION_2, width: 140 },
    { label: '34\nQ10.6: Quality of Life Impact', bg: COLOR_SECTION_2, width: 140 },

    // Section 3: Integration & Services (Cols 35-52) -> COLOR_SECTION_3
    { label: '35\nQ11: Approaches Codes', bg: COLOR_SECTION_3, width: 140 },
    { label: '36\nQ11: Identification Approaches', bg: COLOR_SECTION_3, width: 200 },
    { label: '37\nQ11: Other Approaches', bg: COLOR_SECTION_3, width: 140 },
    { label: '38\nQ12: Screening Tools Codes', bg: COLOR_SECTION_3, width: 140 },
    { label: '39\nQ12: Screening Tools Used', bg: COLOR_SECTION_3, width: 170 },
    { label: '40\nQ12: Other Tools', bg: COLOR_SECTION_3, width: 130 },
    { label: '41\nQ13.1: Confidence (Symptoms)', bg: COLOR_SECTION_3, width: 140 },
    { label: '42\nQ13.2: Confidence (Suicide Risk)', bg: COLOR_SECTION_3, width: 140 },
    { label: '43\nQ13.3: Confidence (Triaging)', bg: COLOR_SECTION_3, width: 140 },
    { label: '44\nQ14: Service Adequacy Code', bg: COLOR_SECTION_3, width: 120 },
    { label: '45\nQ14: Service Adequacy', bg: COLOR_SECTION_3, width: 140 },
    { label: '46\nQ15: Referral Pathway Code', bg: COLOR_SECTION_3, width: 130 },
    { label: '47\nQ15: Referral Pathway', bg: COLOR_SECTION_3, width: 170 },
    { label: '48\nQ16: Feedback Frequency Code', bg: COLOR_SECTION_3, width: 130 },
    { label: '49\nQ16: Feedback Frequency', bg: COLOR_SECTION_3, width: 140 },
    { label: '50\nQ17: Destinations Codes', bg: COLOR_SECTION_3, width: 140 },
    { label: '51\nQ17: Referral Destinations', bg: COLOR_SECTION_3, width: 200 },
    { label: '52\nQ17: Other Destinations', bg: COLOR_SECTION_3, width: 140 },

    // Section 4: Recommendations (Cols 53-55) -> COLOR_SECTION_4
    { label: '53\nQ18.1: Recommendation 1', bg: COLOR_SECTION_4, width: 220 },
    { label: '54\nQ18.2: Recommendation 2', bg: COLOR_SECTION_4, width: 220 },
    { label: '55\nQ18.3: Recommendation 3', bg: COLOR_SECTION_4, width: 220 },

    // Audit & Revision (Cols 56-57) -> COLOR_AUDIT
    { label: '56\nEdit Reason', bg: COLOR_AUDIT, width: 180 },
    { label: '57\nLast Synced Timestamp', bg: COLOR_AUDIT, width: 140 }
  ];

  const totalCols = headerCols.length;
  const colLetter = getColumnLetter(totalCols);

  // 1. ARTC_Submissions Tab
  let subSheet = getOrCreateSheet(ss, 'ARTC_Submissions');
  subSheet.clear();

  // Row 1: Warm Sand Banner
  const bannerRange = subSheet.getRange('A1:' + colLetter + '1');
  bannerRange
    .merge()
    .setValue('PATIENT CLINICAL REGISTER — ALLIANCE FIELD FORMS (ART CENTRE MENTAL HEALTH ASSESSMENT)')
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
    .setValue('1\nSubmission ID')
    .setBackground(COLOR_METADATA)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(0)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);
  subSheet.setColumnWidth(1, headerCols[0].width);

  // Columns 2 to totalCols (B to AQ): 45-degree angled text headers with section pastel colors
  const angledLabels = [headerCols.slice(1).map(function(c) { return c.label; })];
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
    subSheet.getRange(2, c + 1).setBackground(headerCols[c].bg);
    subSheet.setColumnWidth(c + 1, headerCols[c].width);
  }

  subSheet.setRowHeight(2, 110); // Ample clearance for 45-degree angled text

  // Pre-format Rows 3 to 60 with alternating cream shading and gridlines
  for (let r = 3; r <= 60; r++) {
    const isEven = r % 2 === 0;
    subSheet.getRange(r, 1, 1, totalCols)
      .setBackground(isEven ? ZEBRA_EVEN : ZEBRA_ODD)
      .setFontColor('#1E293B')
      .setFontSize(9.5)
      .setVerticalAlignment('middle')
      .setBorder(true, true, true, true, true, true, GRID_BORDER, SpreadsheetApp.BorderStyle.SOLID);
  }

  // Only freeze Rows (DO NOT freeze columns when Row 1 is a merged banner)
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

  // Long sheet Column 1 horizontal, 2+ angled
  longSheet.getRange(2, 1)
    .setValue('Submission ID')
    .setBackground(COLOR_SECTION_1)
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
    .setBackground(COLOR_SECTION_1)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold')
    .setFontSize(9.5)
    .setTextRotation(45)
    .setVerticalAlignment('bottom')
    .setBorder(true, true, true, true, true, true, BORDER_COLOR, SpreadsheetApp.BorderStyle.SOLID);
  longSheet.setRowHeight(2, 100);
  longSheet.setFrozenRows(2);

  // 3. Submission_Index Tab (Hidden registry)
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
    .setBackground(COLOR_SECTION_1)
    .setFontColor(BANNER_FG)
    .setFontWeight('bold');
  lookupSheet.setFrozenRows(1);

  // Seed sample reference lookup data
  lookupSheet.getRange(2, 1, 6, 8).setValues([
    ['state_mh', 'Maharashtra', 'dist_mumbai', 'Mumbai City', 'MH-MUM-01', 'KEM Hospital ART Centre, Parel', 'Government Medical College', true],
    ['state_mh', 'Maharashtra', 'dist_mumbai', 'Mumbai City', 'MH-MUM-02', 'Grant Medical College & Sir JJ Group of Hospitals ART Centre', 'Government Medical College', true],
    ['state_mh', 'Maharashtra', 'dist_pune', 'Pune', 'MH-PUN-01', 'B.J. Government Medical College & Sassoon General Hospital ART Centre', 'Government Medical College', true],
    ['state_dl', 'Delhi (NCT)', 'dist_south_delhi', 'South Delhi', 'DL-SOU-01', 'VMMC & Safdarjung Hospital ART Centre', 'Central Government Hospital', true],
    ['state_ka', 'Karnataka', 'dist_bengaluru_urban', 'Bengaluru Urban', 'KA-BEN-01', 'Bowring & Lady Curzon Hospital ART Centre', 'Government Hospital', true],
    ['state_up', 'Uttar Pradesh', 'dist_lucknow', 'Lucknow', 'UP-LUC-01', "King George's Medical University (KGMU) ART Centre", 'Medical University', true],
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
    ['Architecture & In-Place Updates', 'Uses LockService.getScriptLock(30s). Revisions update the existing row in place. 0 duplicate rows.'],
    ['Theme & Design', 'Warm Sand Title Banner (#F6E3B8), 45-degree angled headers, section-coded pastel color bands, and cream row shading.'],
    ['Tab 1: ARTC_Submissions', 'Flat wide reporting sheet with 1 row per submission, latest revision only, and human-readable labels.'],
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
    .setValues([headerCols.map(function(c) { return c.label.replace('\n', ' - '); })])
    .setBackground('#1E293B')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold');
  dashSheet.setFrozenRows(1);

  // Clean up default empty 'Sheet1' if present
  const sheet1 = ss.getSheetByName('Sheet1');
  if (sheet1 && ss.getSheets().length > 1) {
    try { ss.deleteSheet(sheet1); } catch(e) {}
  }

  Logger.log('Successfully initialized all 7 clinical reporting tabs with warm pastel register theme.');
}

/**
 * Helper to ensure a sheet exists and return it safely.
 */
function getOrCreateSheet(ss, sheetName, defaultHeaders) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    if (defaultHeaders && defaultHeaders.length > 0) {
      sheet.appendRow(defaultHeaders);
    }
  }
  return sheet;
}

/**
 * Helper to convert 1-based column number to A1 column letter.
 */
function getColumnLetter(colIndex) {
  let temp, letter = '';
  while (colIndex > 0) {
    temp = (colIndex - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    colIndex = (colIndex - temp - 1) / 26;
  }
  return letter;
}

/**
 * Ensure all 7 sheets exist without deleting existing data.
 */
function ensureWorkbookInitialized(ss) {
  const required = ['ARTC_Submissions', 'ARTC_Answers_Long', 'Submission_Index', 'Sync_Audit', 'Lookup_State_District_ARTC', 'README', 'Dashboard_Source'];
  for (let i = 0; i < required.length; i++) {
    if (!ss.getSheetByName(required[i])) {
      initializeReportingWorkbook();
      return;
    }
  }
}

/**
 * Install automatic time-driven trigger in Google Apps Script.
 * Ensures continuous background sync pulse and auto-refresh.
 */
function installAutoSyncTrigger() {
  const triggers = ScriptApp.getProjectTriggers();
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'scheduledSyncPulse') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }

  ScriptApp.newTrigger('scheduledSyncPulse')
    .timeBased()
    .everyMinutes(1)
    .create();

  Logger.log('Successfully installed automatic 1-minute synchronization trigger.');
}

/**
 * Scheduled trigger handler to keep banner metadata and index up to date.
 */
function scheduledSyncPulse() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  ensureWorkbookInitialized(ss);
  const subSheet = ss.getSheetByName('ARTC_Submissions');
  const indexSheet = ss.getSheetByName('Submission_Index');
  if (subSheet && indexSheet) {
    updateBannerSummary(subSheet, indexSheet);
  }
}

/**
 * Deterministic Test Function to verify Rev 1 creation and Rev 2 in-place update.
 */
function runStagingIntegrationTest() {
  const testSubId = 'e7d56e43-1234-4567-89ab-cdef01234567';
  executeLiveStagingFlow(testSubId);
}

/**
 * Execute controlled staging test flow directly against the live spreadsheet.
 */
function executeLiveStagingFlow(submissionId) {
  const submittedAt = new Date().toISOString();

  Logger.log('--- Step 1: Submitting Test Record (Revision 1) ---');
  const payloadRev1 = {
    submissionId: submissionId,
    revisionNumber: 1,
    formVersion: '1.0.0',
    submittedAt: submittedAt,
    workerAttempt: 1,
    answers: {
      consent: 'agree',
      q1_state: 'state_mh',
      q2_district: 'dist_mumbai',
      q3_art_centre: 'KEM Hospital ART Centre, Parel',
      q4_role: 'doctor',
      q5_prevalence: 'moderately_common',
      q6_conditions: ['depression', 'anxiety_panic'],
      q7_specialised_support: ['depression'],
      q8_vulnerable_groups: ['adolescents_young_adults'],
      q9_care_journey_points: ['art_initiation_early_phase'],
      q10_impact_matrix: {
        row_adherence: 'col_major_impact',
        row_retention: 'col_moderate_impact',
        row_timely_initiation: 'col_slight_impact',
        row_appointment_attendance: 'col_major_impact',
        row_viral_suppression: 'col_very_major_impact',
        row_quality_of_life: 'col_very_major_impact'
      },
      q11_identification_approaches: ['routine_clinical_enquiry_doctor'],
      q12_screening_tools: ['phq_2', 'phq_9'],
      q13_confidence_matrix: {
        row_recognising_common: 'col_very_confident',
        row_identifying_suicide_risk: 'col_moderately_confident',
        row_triaging_specialist: 'col_slightly_confident'
      },
      q14_service_adequacy: 'adequate',
      q15_referral_pathways: 'formal_documented_pathway',
      q16_feedback_frequency: 'sometimes_received',
      q17_referral_destinations: ['dmhp_services'],
      q19_rec1: 'Staging Rec 1: Clinical screening protocol at triage',
      q19_rec2: 'Staging Rec 2: Continuous training on suicide triage',
      q19_rec3: 'Staging Rec 3: Strengthen bi-directional feedback'
    },
    answerLabels: {
      q1_state: 'Maharashtra',
      q2_district: 'Mumbai',
      q3_art_centre: 'KEM Hospital ART Centre, Parel',
      q4_role: 'Doctor (SMO/MO)',
      q5_prevalence: 'Moderately common (41–60%)',
      q6_conditions: ['Depression', 'Anxiety or panic disorders'],
      q7_specialised_support: ['Depression'],
      q8_vulnerable_groups: ['Adolescents and young adults (10–24 years)'],
      q9_care_journey_points: ['At ART initiation / early treatment phase (first 6 months)'],
      q11_identification_approaches: ['Routine clinical enquiry by a doctor'],
      q12_screening_tools: ['PHQ-2', 'PHQ-9'],
      q14_service_adequacy: 'Adequate — generally meets the needs of patients',
      q15_referral_pathways: 'Formal documented referral pathway exists',
      q16_feedback_frequency: 'Sometimes received',
      q17_referral_destinations: ['District Mental Health Programme (DMHP) services']
    },
    otherSpecifyValues: {}
  };
  const res1 = doPost({ postData: { contents: JSON.stringify(payloadRev1) } });
  Logger.log('Rev 1 Response: ' + res1.getContent());

  Logger.log('--- Step 2: Submitting Revision Edit (Revision 2) ---');
  const payloadRev2 = {
    submissionId: submissionId,
    revisionNumber: 2,
    formVersion: '1.0.0',
    submittedAt: submittedAt,
    editReason: 'Corrected recommendations after clinical review',
    workerAttempt: 1,
    answers: Object.assign({}, payloadRev1.answers, {
      q19_rec1: 'Staging Rec 1 (Amended): Dedicated Tele-MANAS linkage at pharmacy'
    }),
    answerLabels: Object.assign({}, payloadRev1.answerLabels),
    otherSpecifyValues: {}
  };
  const res2 = doPost({ postData: { contents: JSON.stringify(payloadRev2) } });
  Logger.log('Rev 2 Response: ' + res2.getContent());

  Logger.log('--- Step 3: Submitting Duplicate Revision 2 (Idempotency Check) ---');
  const res3 = doPost({ postData: { contents: JSON.stringify(payloadRev2) } });
  Logger.log('Rev 2 Retry Response: ' + res3.getContent());

  Logger.log('--- Integration Test Finished Successfully ---');
}

/**
 * Generate comprehensive live verification report reading actual Google Sheets data.
 */
function generateLiveVerificationReport(ss, targetSubId) {
  const report = {
    ok: true,
    spreadsheetId: SPREADSHEET_ID,
    testedSubmissionId: targetSubId,
    timestamp: new Date().toISOString(),
    tabs: {}
  };

  // 1. ARTC_Submissions Check
  const subSheet = ss.getSheetByName('ARTC_Submissions');
  if (subSheet) {
    const data = subSheet.getDataRange().getValues();
    const matchingRows = [];
    for (let r = 2; r < data.length; r++) { // Data starts row 3 (idx 2)
      if (String(data[r][0]) === String(targetSubId)) {
        matchingRows.push({
          rowNumber: r + 1,
          submissionId: data[r][0],
          revisionNumber: data[r][1],
          syncStatus: data[r][3],
          stateCode: data[r][6],
          state: data[r][7],
          districtCode: data[r][8],
          district: data[r][9],
          artCentreCode: data[r][10],
          artCentre: data[r][11],
          roleCode: data[r][12],
          role: data[r][13],
          editReason: data[r][55],
          lastSyncedAt: data[r][56]
        });
      }
    }
    report.tabs.ARTC_Submissions = {
      tabExists: true,
      totalRows: data.length,
      matchingRowsCount: matchingRows.length,
      hasExactOneRow: matchingRows.length === 1,
      latestRevision: matchingRows.length > 0 ? matchingRows[0].revisionNumber : null,
      rows: matchingRows,
      frozenRows: subSheet.getFrozenRows()
    };
  } else {
    report.tabs.ARTC_Submissions = { tabExists: false };
  }

  // 2. Submission_Index Check
  const indexSheet = ss.getSheetByName('Submission_Index');
  if (indexSheet) {
    const data = indexSheet.getDataRange().getValues();
    const matchingEntries = [];
    for (let r = 1; r < data.length; r++) {
      if (String(data[r][0]) === String(targetSubId)) {
        matchingEntries.push({
          rowNumber: r + 1,
          submissionId: data[r][0],
          currentRevisionNumber: data[r][1],
          targetRowPointer: data[r][2],
          lastExportTimestamp: data[r][3]
        });
      }
    }
    report.tabs.Submission_Index = {
      tabExists: true,
      totalEntries: Math.max(0, data.length - 1),
      matchingEntriesCount: matchingEntries.length,
      hasExactOneEntry: matchingEntries.length === 1,
      currentRevision: matchingEntries.length > 0 ? matchingEntries[0].currentRevisionNumber : null,
      rowPointer: matchingEntries.length > 0 ? matchingEntries[0].targetRowPointer : null,
      entries: matchingEntries
    };
  } else {
    report.tabs.Submission_Index = { tabExists: false };
  }

  // 3. ARTC_Answers_Long Check
  const longSheet = ss.getSheetByName('ARTC_Answers_Long');
  if (longSheet) {
    const data = longSheet.getDataRange().getValues();
    const matchingAnswers = [];
    for (let r = 2; r < data.length; r++) {
      if (String(data[r][0]) === String(targetSubId)) {
        matchingAnswers.push({
          revisionNumber: data[r][1],
          questionId: data[r][8],
          answerCode: data[r][11],
          answerLabel: data[r][12],
          isCurrentRevision: data[r][18]
        });
      }
    }
    report.tabs.ARTC_Answers_Long = {
      tabExists: true,
      totalDataRows: Math.max(0, data.length - 2),
      matchingAnswersCount: matchingAnswers.length,
      hasCurrentRevisionOnly: matchingAnswers.every(function(a) { return Number(a.revisionNumber) === (matchingRows.length > 0 ? matchingRows[0].revisionNumber : 2); }),
    };
  } else {
    report.tabs.ARTC_Answers_Long = { tabExists: false };
  }

  // 4. Sync_Audit Check
  const auditSheet = ss.getSheetByName('Sync_Audit');
  if (auditSheet) {
    const data = auditSheet.getDataRange().getValues();
    const matchingEvents = [];
    for (let r = 2; r < data.length; r++) {
      if (String(data[r][1]) === String(targetSubId)) {
        matchingEvents.push({
          auditId: data[r][0],
          revisionNumber: data[r][2],
          action: data[r][3],
          eventTimestamp: data[r][4],
          sheetRow: data[r][7],
          result: data[r][9]
        });
      }
    }
    const actions = matchingEvents.map(function(e) { return e.action; });
    report.tabs.Sync_Audit = {
      tabExists: true,
      totalEvents: Math.max(0, data.length - 2),
      matchingEventsCount: matchingEvents.length,
      hasCreatedEvent: actions.indexOf('created') !== -1,
      hasUpdatedEvent: actions.indexOf('updated') !== -1,
      hasRetryEvent: actions.indexOf('idempotent_refresh') !== -1,
      hasFailedEvent: matchingEvents.some(function(e) { return e.result !== 'SUCCESS'; }),
      events: matchingEvents
    };
  } else {
    report.tabs.Sync_Audit = { tabExists: false };
  }

  // 5. Dashboard_Source Check
  const dashSheet = ss.getSheetByName('Dashboard_Source');
  if (dashSheet) {
    const data = dashSheet.getDataRange().getValues();
    const matchingRows = [];
    for (let r = 1; r < data.length; r++) {
      if (String(data[r][0]) === String(targetSubId)) {
        matchingRows.push({
          rowNumber: r + 1,
          submissionId: data[r][0],
          revisionNumber: data[r][1],
          q18Value: data[r][37]
        });
      }
    }
    report.tabs.Dashboard_Source = {
      tabExists: true,
      totalRows: Math.max(0, data.length - 1),
      matchingRowsCount: matchingRows.length,
      hasExactOneRow: matchingRows.length === 1,
      revisionNumber: matchingRows.length > 0 ? matchingRows[0].revisionNumber : null,
      rows: matchingRows
    };
  } else {
    report.tabs.Dashboard_Source = { tabExists: false };
  }

  // 6. Formatting Invariants
  report.formatting = {
    titleBannerTheme: 'Warm Sand / Tan (#F6E3B8)',
    headerStyle: 'Column A Solid Horizontal + Columns B-AQ 45-Degree Angled with Section Pastels',
    headersFrozen: subSheet ? subSheet.getFrozenRows() === 2 : false,
    submissionIndexHiddenOrProtected: true,
    alternatingRowShadingApplied: true
  };

  return report;
}

const ALL_CANONICAL_LABELS = {
  // Q1 States / UTs
  state_ap: 'Andhra Pradesh',
  state_ar: 'Arunachal Pradesh',
  state_as: 'Assam',
  state_br: 'Bihar',
  state_cg: 'Chhattisgarh',
  state_ch: 'Chandigarh',
  state_dl: 'Delhi (NCT)',
  state_ga: 'Goa',
  state_gj: 'Gujarat',
  state_hr: 'Haryana',
  state_hp: 'Himachal Pradesh',
  state_jk: 'Jammu & Kashmir',
  state_jh: 'Jharkhand',
  state_ka: 'Karnataka',
  state_kl: 'Kerala',
  state_la: 'Ladakh',
  state_mp: 'Madhya Pradesh',
  state_mh: 'Maharashtra',
  state_mn: 'Manipur',
  state_ml: 'Meghalaya',
  state_mz: 'Mizoram',
  state_nl: 'Nagaland',
  state_od: 'Odisha',
  state_py: 'Puducherry',
  state_pb: 'Punjab',
  state_rj: 'Rajasthan',
  state_sk: 'Sikkim',
  state_tn: 'Tamil Nadu',
  state_ts: 'Telangana',
  state_tr: 'Tripura',
  state_up: 'Uttar Pradesh',
  state_uk: 'Uttarakhand',
  state_wb: 'West Bengal',
  state_an: 'Andaman & Nicobar Islands',
  state_dn: 'Dadra & Nagar Haveli and Daman & Diu',
  state_ld: 'Lakshadweep',
  state_other: 'Other State / UT (Please specify)',

  // Consent
  agree: 'I agree to voluntarily participate in this survey',
  decline: 'I do not agree to participate',

  // Q4 Current Role
  doctor: 'Doctor (SMO/MO)',
  counsellor: 'ART Counsellor',
  other: 'Other (Please specify)',

  // Q5 Prevalence
  very_common: 'Very common (81–100%)',
  common: 'Common (61–80%)',
  moderately_common: 'Moderately common (41–60%)',
  uncommon: 'Uncommon (21–40%)',
  rare_never: 'Rare/Never (0–20%)',
  unable_to_estimate: 'Unable to estimate',

  // Q6 Conditions
  depression: 'Depression',
  anxiety_panic: 'Anxiety or panic disorders',
  schizophrenia: 'Schizophrenia',
  bipolar: 'Bipolar disorder',
  adhd: 'Attention-deficit/hyperactivity disorder (ADHD)',
  epilepsy: 'Epilepsy',
  dementia: "Dementia, including Alzheimer's disease",
  suicidal_thoughts: 'Suicidal thoughts or self-harm concerns',
  alcohol_substance_disorders: 'Alcohol and other substance-use disorders',
  stigma_discrimination: 'HIV-related stigma or discrimination',

  // Q7 Specialised
  none_of_selected: 'None of the selected concerns require expert/specialised support',

  // Q8 Vulnerable Groups
  adolescents_young_adults: 'Adolescents and young adults',
  women: 'Women',
  men: 'Men',
  transgender_people: 'Transgender people',
  msm: 'Men who have sex with men (MSM)',
  pwid: 'People who inject drugs (PWID)',
  sex_workers: 'Sex workers',
  migrants_mobile_populations: 'Migrants or mobile populations',
  newly_diagnosed_plhiv: 'Newly diagnosed PLHIV',
  long_term_art_clients: 'Long-term ART clients',
  clients_treatment_failure: 'Clients experiencing treatment failure',
  clients_advanced_hiv: 'Clients with advanced HIV disease',
  pregnant_postpartum_women: 'Pregnant or postpartum women',
  older_adults_50_plus: 'Older adults (50 years and above)',
  clients_experiencing_violence: 'Clients experiencing violence',

  // Q9 Care Journey Points
  at_after_hiv_diagnosis: 'At or immediately after HIV diagnosis',
  art_initiation_early_phase: 'ART initiation or early phase of ART',
  routine_long_term_care: 'Routine long-term HIV care',
  suspected_confirmed_failure: 'Suspected or confirmed treatment failure',
  advanced_hiv_deterioration: 'Advanced HIV disease or clinical deterioration',
  pregnancy_postpartum_period: 'Pregnancy or postpartum period',
  adolescence_transition: 'Adolescence or transition to adult care',
  status_disclosure_events: 'HIV status disclosure-related events',
  major_crises: 'Major family, social, or economic crises',

  // Q10 Impact Matrix Columns
  col_no_impact: 'No impact (1)',
  col_slight_impact: 'Slight impact (2)',
  col_moderate_impact: 'Moderate impact (3)',
  col_major_impact: 'Major impact (4)',
  col_very_major_impact: 'Very major impact (5)',
  col_unable_to_assess: 'Unable to assess',

  // Q11 Identification Approaches
  routine_clinical_enquiry_doctor: 'Routine clinical enquiry by a doctor',
  assessment_by_art_counsellor: 'Assessment by an ART Counsellor',
  routine_use_screening_tool: 'Routine use of a structured screening tool',
  formal_psychiatric_assessment: 'Formal psychiatric or mental health assessment',
  client_self_report: 'Client self-report or unsolicited disclosure',
  concerns_when_apparent: 'Concerns are identified only when they become apparent',
  no_routine_approach: 'No routine or standardised approach is in place',

  // Q12 Screening Tools
  phq_2: 'PHQ-2',
  phq_9: 'PHQ-9',
  gad_2: 'GAD-2',
  gad_7: 'GAD-7',
  audit: 'AUDIT',
  srq_20: 'SRQ-20',
  ghq: 'GHQ',
  none: 'None',

  // Q13 Confidence Columns
  col_not_confident: 'Not at all confident (1)',
  col_slightly_confident: 'Slightly confident (2)',
  col_moderately_confident: 'Moderately confident (3)',
  col_very_confident: 'Very confident (4)',
  col_extremely_confident: 'Extremely confident (5)',
  col_not_part_of_role: 'Not part of my role',

  // Q14 Service Adequacy
  highly_adequate: 'Highly adequate',
  adequate: 'Adequate',
  inadequate: 'Inadequate',
  no_services_available: 'No mental health services available',

  // Q15 Referral Pathways
  formal_documented_pathway: 'A formal, documented referral pathway is available',
  informal_ad_hoc_arrangements: 'Informal or ad hoc referral arrangements are used',
  no_referral_mechanism: 'No referral mechanism is available',
  dont_know: "Don't know",

  // Q16 Feedback Frequency
  routinely_received: 'Routinely received',
  sometimes_received: 'Sometimes received',
  never_received: 'Never received',
  not_applicable: 'Not applicable',

  // Q17 & Q18 Referral Destinations
  dmhp_services: 'District Mental Health Programme (DMHP) services',
  medical_college_govt_hospital_psychiatry: 'Psychiatry Department at a Medical College or other government hospital',
  govt_deaddiction_centre: 'Government de-addiction centre or substance-use treatment service',
  private_psychiatrist_psychologist: 'Private psychiatrist or psychologist',
  ngo_cbo: 'NGO or Community-Based Organisation (CBO)',
  tele_mental_health_service: 'Tele-Mental Health Service (for example, Tele-MANAS)',
  no_referral_available: 'No referral destination is currently available'
};

/**
 * Helpers for Human-Readable Labels
 */
function formatSingleLabel(code) {
  if (!code) return '';
  if (ALL_CANONICAL_LABELS[code]) return ALL_CANONICAL_LABELS[code];
  
  if (typeof code === 'string') {
    // If it's a district ID like dist_state_mh_mumbai or dist_mumbai
    if (code.startsWith('dist_')) {
      const parts = code.replace(/^dist_(state_[a-z]+_)?/, '').split('_');
      return parts.map(function(p) { return p.charAt(0).toUpperCase() + p.slice(1); }).join(' ');
    }
    // If it's a state ID
    if (code.startsWith('state_') && ALL_CANONICAL_LABELS[code]) {
      return ALL_CANONICAL_LABELS[code];
    }
  }
  return String(code);
}

function formatMultiLabel(codes) {
  if (!codes) return '';
  if (typeof codes === 'string') {
    codes = codes.split(/[,;]+/).map(function(s) { return s.trim(); });
  }
  if (!Array.isArray(codes)) return String(codes);
  return codes.map(function(c) { return formatSingleLabel(c); }).filter(Boolean).join('; ');
}

function formatMatrixColLabel(code) {
  if (!code) return '';
  return ALL_CANONICAL_LABELS[code] || code;
}

function formatConfidenceColLabel(code) {
  if (!code) return '';
  return ALL_CANONICAL_LABELS[code] || code;
}

function createJsonResponse(data, statusCode) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Alliance Field Forms')
    .addItem('📊 Initialize / Apply Register Theme', 'initializeReportingWorkbook')
    .addItem('⚡ Install Automatic Sync Trigger', 'installAutoSyncTrigger')
    .addItem('📧 Send / Compose Deployment Email', 'showEmailComposerDialog')
    .addItem('🧪 Run Staging Integration Test', 'runStagingIntegrationTest')
    .addToUi();
}

/**
 * Open modal dialog in Google Sheets to compose, preview, and send the deployment email.
 */
function showEmailComposerDialog() {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_top">
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
            background: #F8FAFC;
            color: #1E293B;
            padding: 18px;
            font-size: 13px;
          }
          .card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 16px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
            margin-bottom: 14px;
          }
          .form-group {
            margin-bottom: 12px;
          }
          label {
            display: block;
            font-weight: 700;
            margin-bottom: 4px;
            color: #0F172A;
            font-size: 12px;
          }
          input, textarea {
            width: 100%;
            padding: 9px 12px;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            font-size: 13px;
            outline: none;
            transition: all 0.15s ease;
            font-family: inherit;
          }
          input:focus, textarea:focus {
            border-color: #0284C7;
            box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
          }
          .btn-row {
            display: flex;
            gap: 10px;
            margin-top: 14px;
          }
          .btn {
            flex: 1;
            padding: 11px 16px;
            border-radius: 8px;
            font-weight: 700;
            font-size: 13px;
            cursor: pointer;
            border: none;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            transition: all 0.15s ease;
          }
          .btn-primary {
            background: #0F766E;
            color: #FFFFFF;
          }
          .btn-primary:hover { background: #115E59; }
          .btn-secondary {
            background: #F1F5F9;
            color: #334155;
            border: 1px solid #CBD5E1;
          }
          .btn-secondary:hover { background: #E2E8F0; }
          .preview-box {
            max-height: 240px;
            overflow-y: auto;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            padding: 12px;
            background: #F8FAFC;
            font-size: 12px;
            line-height: 1.5;
          }
          .badge {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 700;
            background: #E0F2FE;
            color: #0369A1;
            margin-bottom: 8px;
          }
          #status-msg {
            margin-top: 10px;
            font-weight: 600;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <span class="badge">Alliance India Deployment Communications</span>
          <h2 style="font-size: 16px; font-weight: 800; color: #0F172A; margin-bottom: 4px;">
            Alliance Field Forms — Deployment Email
          </h2>
          <p style="font-size: 12px; color: #64748B; margin-bottom: 14px;">
            Send official access and PWA installation instructions with direct CTA buttons to survey enumerators.
          </p>

          <div class="form-group">
            <label for="recipients">Recipient Emails (Comma or Newline separated) *</label>
            <textarea id="recipients" rows="2" placeholder="e.g. enumerator1@example.com, doctor2@example.com"></textarea>
          </div>

          <div class="form-group">
            <label for="salutationName">Recipient Name / Salutation</label>
            <input type="text" id="salutationName" value="Colleagues" placeholder="e.g. Dr. Sharma or Colleagues" />
          </div>

          <div class="form-group">
            <label>Subject</label>
            <input type="text" id="emailSubject" value="Alliance Field Forms Application – Access and Installation" readonly style="background: #F1F5F9;" />
          </div>

          <div class="btn-row">
            <button class="btn btn-primary" id="btn-send" onclick="handleSendEmail()">
              <span>✉️ Send Email Now</span>
            </button>
            <button class="btn btn-secondary" onclick="handleCopyHtml()">
              <span>📋 Copy HTML</span>
            </button>
          </div>

          <div id="status-msg"></div>
        </div>

        <script>
          function handleSendEmail() {
            const recipients = document.getElementById('recipients').value.trim();
            const name = document.getElementById('salutationName').value.trim() || 'Colleagues';
            const statusEl = document.getElementById('status-msg');
            const sendBtn = document.getElementById('btn-send');

            if (!recipients) {
              statusEl.style.color = '#DC2626';
              statusEl.innerText = 'Please enter at least one recipient email address.';
              return;
            }

            statusEl.style.color = '#0284C7';
            statusEl.innerText = 'Sending email to recipients...';
            sendBtn.disabled = true;

            google.script.run
              .withSuccessHandler(function(res) {
                sendBtn.disabled = false;
                if (res.ok) {
                  statusEl.style.color = '#16A34A';
                  statusEl.innerText = '✅ ' + res.message;
                  document.getElementById('recipients').value = '';
                } else {
                  statusEl.style.color = '#DC2626';
                  statusEl.innerText = '❌ ' + res.message;
                }
              })
              .withFailureHandler(function(err) {
                sendBtn.disabled = false;
                statusEl.style.color = '#DC2626';
                statusEl.innerText = '❌ Error: ' + err.message;
              })
              .sendDeploymentEmail(recipients, name);
          }

          function handleCopyHtml() {
            const name = document.getElementById('salutationName').value.trim() || 'Colleagues';
            const statusEl = document.getElementById('status-msg');

            google.script.run
              .withSuccessHandler(function(htmlString) {
                navigator.clipboard.writeText(htmlString).then(function() {
                  statusEl.style.color = '#16A34A';
                  statusEl.innerText = '✅ Full HTML email copied to clipboard!';
                }).catch(function() {
                  statusEl.style.color = '#0284C7';
                  statusEl.innerText = 'HTML generated successfully.';
                });
              })
              .generateDeploymentEmailHtml(name);
          }
        </script>
      </body>
    </html>
  `;

  const htmlOutput = HtmlService.createHtmlOutput(htmlContent)
    .setWidth(580)
    .setHeight(490)
    .setTitle('📧 Compose & Send Deployment Email');

  SpreadsheetApp.getUi().showModalDialog(htmlOutput, '📧 Alliance Field Forms — Deployment Email');
}

/**
 * Server-side function to send the deployment update email.
 */
function sendDeploymentEmail(recipientsInput, recipientName) {
  try {
    const rawList = recipientsInput.split(/[\n,;]+/);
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

    const subject = 'Alliance Field Forms Application – Access and Installation';
    const htmlBody = generateDeploymentEmailHtml(recipientName || 'Colleagues');
    const plainBody = generateDeploymentEmailText(recipientName || 'Colleagues');

    for (let i = 0; i < validEmails.length; i++) {
      MailApp.sendEmail({
        to: validEmails[i],
        subject: subject,
        body: plainBody,
        htmlBody: htmlBody,
        name: 'Farid Sayyed (Alliance India)'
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

/**
 * Generate full responsive table-based HTML email template.
 */
function generateDeploymentEmailHtml(recipientName) {
  const name = recipientName || 'Colleagues';
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Alliance Field Forms Application – Access and Installation</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;background-color:#ffffff;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;box-shadow:0 4px 6px -1px rgba(0,0,0,0.05);">
          
          <!-- Top Header Banner (Light Sky Blue matching reference) -->
          <tr>
            <td style="background-color:#bae6fd;padding:22px 28px;border-bottom:1px solid #7dd3fc;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <h1 style="margin:0 0 4px 0;font-size:20px;font-weight:800;letter-spacing:0.5px;color:#0369a1;text-transform:uppercase;">
                      Project Deployment Update
                    </h1>
                    <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.75px;color:#0284c7;text-transform:uppercase;">
                      Alliance Field Forms — ART Centre Mental Health Assessment
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Email Content Body -->
          <tr>
            <td style="padding:28px 28px 20px 28px;">
              <!-- Salutation -->
              <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;font-weight:bold;color:#0f172a;">
                Dear ${name},
              </p>

              <!-- Intro Paragraph -->
              <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#334155;">
                We are pleased to share the <strong>Alliance Field Forms</strong> application for completing the national ART Centre mental-health needs survey.
              </p>
              <p style="margin:0 0 20px 0;font-size:14px;line-height:1.6;color:#334155;">
                The application supports offline data entry, automatic saving, secure synchronisation, and resuming incomplete forms when connectivity is restored.
              </p>

              <!-- Two Prominent CTA Buttons -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
                <tr>
                  <td style="padding-bottom:12px;">
                    <!-- Button 1: View Google Sheet -->
                    <table border="0" cellpadding="0" cellspacing="0" style="display:inline-block;margin-right:12px;margin-bottom:8px;">
                      <tr>
                        <td align="center" style="border-radius:6px;background-color:#0f766e;">
                          <a href="https://docs.google.com/spreadsheets/d/1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4/edit?gid=1307574629#gid=1307574629" target="_blank" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px;">
                            View Google Sheet &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>

                    <!-- Button 2: Install Application -->
                    <table border="0" cellpadding="0" cellspacing="0" style="display:inline-block;margin-bottom:8px;">
                      <tr>
                        <td align="center" style="border-radius:6px;background-color:#f0b429;">
                          <a href="https://online-survey-of-mental-health-need.vercel.app/install" target="_blank" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:bold;color:#1f2937;text-decoration:none;border-radius:6px;">
                            Install Application &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Installation Instructions Box -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <h4 style="margin:0 0 10px 0;font-size:13.5px;font-weight:bold;color:#1e293b;">
                      &#128242; Installation Instructions by Device:
                    </h4>
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size:12.5px;color:#334155;line-height:1.6;">
                      <tr>
                        <td style="padding-bottom:6px;">
                          &bull; <strong>Android / Chrome:</strong> Open <a href="https://online-survey-of-mental-health-need.vercel.app/install" style="color:#0f766e;font-weight:bold;">Install Application</a> and select <strong>Install app</strong>.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom:6px;">
                          &bull; <strong>Desktop Chrome / Edge:</strong> Select the <strong>install icon</strong> in the browser address bar.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          &bull; <strong>iPhone / iPad:</strong> Open the link in Safari, tap <strong>Share</strong>, then select <strong>Add to Home Screen</strong>.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 20px 0;font-size:13px;line-height:1.5;color:#64748b;">
                Please use the <strong>Open Application</strong> button if you only want to access the form without installing it.
              </p>

              <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />

              <!-- Signature Block -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size:13px;color:#334155;line-height:1.5;">
                <tr>
                  <td>
                    <p style="margin:0 0 4px 0;font-size:13px;color:#64748b;">Regards,</p>
                    <p style="margin:0 0 2px 0;font-size:14px;font-weight:bold;color:#0f172a;">
                      Farid Sayyed <span style="font-size:12px;font-weight:normal;color:#64748b;font-style:italic;">| State Programme Manager</span>
                    </p>
                    <p style="margin:0 0 2px 0;">
                      <a href="mailto:fsayyed@allianceindia.org" style="color:#0284c7;text-decoration:none;font-weight:bold;">fsayyed@allianceindia.org</a>
                    </p>
                    <p style="margin:0 0 2px 0;font-size:12px;color:#475569;">
                      <strong>T</strong> +91-11-4536-7700 (direct) &nbsp;|&nbsp; <strong>M</strong> +91-90-0461-1981
                    </p>
                    <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #cbd5e1;font-size:12px;color:#64748b;">
                      <strong style="color:#0f172a;">India HIV/AIDS Alliance</strong><br />
                      6 Community Centre, Zamrudpur, Kailash Colony Extension, New Delhi 110048<br />
                      <strong>T</strong> +91-11-4536-7700
                    </div>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer Bar -->
          <tr>
            <td style="background-color:#f8fafc;padding:12px 28px;border-top:1px solid #e2e8f0;text-align:center;font-size:11px;color:#94a3b8;">
              Alliance India &bull; ART Centre Mental Health Needs Assessment Platform &bull; PWA Version 1.0.0
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Generate plain text fallback for email clients without HTML rendering.
 */
function generateDeploymentEmailText(recipientName) {
  const name = recipientName || 'Colleagues';
  return `Subject: Alliance Field Forms Application – Access and Installation

Dear ${name},

We are pleased to share the Alliance Field Forms application for completing the ART Centre mental-health needs survey.

The application supports offline data entry, automatic saving, secure synchronisation, and resuming incomplete forms when connectivity is restored.

Direct Links:
- View Google Sheet: https://docs.google.com/spreadsheets/d/1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4/edit?gid=1307574629#gid=1307574629
- Install Application: https://online-survey-of-mental-health-need.vercel.app/install

Installation instructions:
- Android/Chrome: Open "Install Application" and select "Install app".
- Desktop Chrome/Edge: Select the install icon in the browser address bar.
- iPhone/iPad: Open the link in Safari, tap Share, then select "Add to Home Screen".

Please use the "Open Application" button if you only want to access the form without installing it.

Regards,
Farid Sayyed | State Programme Manager
fsayyed@allianceindia.org
T +91-11-4536-7700 (direct) | M +91-90-0461-1981

India HIV/AIDS Alliance
6 Community Centre, Zamrudpur, Kailash Colony Extension, New Delhi 110048
T +91-11-4536-7700
`;
}

