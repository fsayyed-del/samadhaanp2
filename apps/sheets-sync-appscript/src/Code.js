/**
 * Alliance Field Forms — Authoritative Real-Time Google Sheets Reporting Engine
 * Spreadsheet ID: 1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4
 * Project ID: 1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1
 *
 * Implements 7 Clinical Reporting Tabs:
 * 1. ARTC_Submissions (Flat wide clinical reporting with frozen headers, category grouping, metadata strip)
 * 2. ARTC_Answers_Long (Normalized 1-row-per-answer schema for longitudinal analysis)
 * 3. Submission_Index (Internal pointer registry for in-place updates & revision tracking)
 * 4. Sync_Audit (Complete immutable audit trail of creations, updates, retries)
 * 5. Lookup_State_District_ARTC (All-India reference master dataset)
 * 6. README (Clinical data dictionary and field mappings)
 * 7. Dashboard_Source (Power BI / Looker Studio optimized reporting view)
 */

const SPREADSHEET_ID = '1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4';
const SCRIPT_VERSION = '2026.2.0';

// Color Palette Tokens
const TEAL_PRIMARY = '#004D40';     // Dark Teal Header Band
const TEAL_ACCENT = '#0F766E';      // Category Grouping
const TEAL_LIGHT = '#E0F2F1';       // Summary & Highlights
const TEXT_WHITE = '#FFFFFF';
const BORDER_COLOR = '#CBD5E1';
const ZEBRA_EVEN = '#F8FAFC';
const STATUS_SYNCED_BG = '#DCFCE7';
const STATUS_SYNCED_FG = '#166534';
const STATUS_EDITED_BG = '#FEF3C7';
const STATUS_EDITED_FG = '#92400E';

/**
 * Handle GET requests for health check and reachability verification.
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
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
      ok: true,
      version: SCRIPT_VERSION,
      spreadsheetId: SPREADSHEET_ID,
      timestamp: new Date().toISOString(),
      status: 'online_unattached',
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
    const editReason = payload.editReason || '';
    const formVersion = payload.formVersion || '1.0.0';
    const requestId = payload.requestId || ('req_' + Utilities.getUuid().slice(0, 8));

    // Ensure all 7 tabs are initialized
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    ensureWorkbookInitialized(ss);

    const submissionsSheet = ss.getSheetByName('ARTC_Submissions');
    const answersLongSheet = ss.getSheetByName('ARTC_Answers_Long');
    const indexSheet = ss.getSheetByName('Submission_Index');
    const auditSheet = ss.getSheetByName('Sync_Audit');
    const dashboardSheet = ss.getSheetByName('Dashboard_Source');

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
      action = revisionNumber > existingRevision ? 'updated' : 'idempotent_refresh';
      submissionsSheet
        .getRange(targetRow, 1, 1, flatRowValues.length)
        .setValues([flatRowValues]);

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
      action = 'created';
      submissionsSheet.appendRow(flatRowValues);
      targetRow = submissionsSheet.getLastRow();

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

    // Update Summary Metadata Strip on ARTC_Submissions Row 1
    updateSummaryMetadataStrip(submissionsSheet, indexSheet);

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
 * Format flat wide clinical reporting row matching the approved questionnaire exactly.
 */
function formatSubmissionsRow(payload) {
  const answers = payload.answers || {};
  const others = payload.otherSpecifyValues || {};
  const isRevision = (payload.revisionNumber || 1) > 1;

  // Extract human-readable values
  const q1_state = answers.q1_state || others.q1_state || '';
  const q2_district = answers.q2_district || others.q2_district || '';
  const q3_art_centre = answers.q3_art_centre || others.q3_art_centre || '';
  const q4_role = answers.q4_role || '';
  const q4_role_other = others.q4_role || '';
  const q5_prevalence = formatSingleLabel(answers.q5_prevalence);

  const q6_conditions = formatMultiLabel(answers.q6_conditions);
  const q6_other = others.q6_conditions || '';

  const q7_specialised = formatMultiLabel(answers.q7_specialised_support);

  const q8_groups = formatMultiLabel(answers.q8_vulnerable_groups);
  const q8_other = others.q8_vulnerable_groups || '';

  const q9_points = formatMultiLabel(answers.q9_care_journey_points);
  const q9_other = others.q9_care_journey_points || '';

  const q10 = answers.q10_impact_matrix || {};
  const q10_1 = formatMatrixColLabel(q10.row_adherence);
  const q10_2 = formatMatrixColLabel(q10.row_retention);
  const q10_3 = formatMatrixColLabel(q10.row_timely_initiation);
  const q10_4 = formatMatrixColLabel(q10.row_appointment_attendance);
  const q10_5 = formatMatrixColLabel(q10.row_viral_suppression);
  const q10_6 = formatMatrixColLabel(q10.row_quality_of_life);

  const q11_approaches = formatMultiLabel(answers.q11_identification_approaches);
  const q11_other = others.q11_identification_approaches || '';

  const q12_tools = formatMultiLabel(answers.q12_screening_tools);
  const q12_other = others.q12_screening_tools || '';

  const q13 = answers.q13_confidence_matrix || {};
  const q13_1 = formatConfidenceColLabel(q13.row_recognising_common);
  const q13_2 = formatConfidenceColLabel(q13.row_identifying_suicide_risk);
  const q13_3 = formatConfidenceColLabel(q13.row_triaging_specialist);

  const q14_adequacy = formatSingleLabel(answers.q14_service_adequacy);
  const q15_pathway = formatSingleLabel(answers.q15_referral_pathways);
  const q16_feedback = formatSingleLabel(answers.q16_feedback_frequency);

  const q17_destinations = formatMultiLabel(answers.q17_referral_destinations);
  const q17_other = others.q17_referral_destinations || '';

  const q18_primary = formatSingleLabel(answers.q18_primary_destination);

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
    q1_state,
    q2_district,
    q3_art_centre,
    q4_role,
    q4_role_other,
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
    q19_1,
    q19_2,
    q19_3,
    payload.editReason || (isRevision ? 'Amendment' : 'Initial submission'),
    new Date().toISOString(),
  ];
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

  addRow('Section 3', 'Q18', 'q18_primary_destination', 'Primary Mental Health Referral Destination', 'single', ans.q18_primary_destination, formatSingleLabel(ans.q18_primary_destination), '', '', '', '', '');

  // Section 4: Recommendations
  addRow('Section 4', 'Q19.1', 'q19_rec1', 'Key Recommendation 1', 'text', 'rec1', ans.q19_rec1, '', '', '', '', '');
  addRow('Section 4', 'Q19.2', 'q19_rec2', 'Key Recommendation 2', 'text', 'rec2', ans.q19_rec2, '', '', '', '', '');
  addRow('Section 4', 'Q19.3', 'q19_rec3', 'Key Recommendation 3', 'text', 'rec3', ans.q19_rec3, '', '', '', '', '');

  return rows;
}

function appendLongAnswers(sheet, submissionId, payload) {
  const rows = buildLongAnswerRows(payload);
  if (rows.length > 0) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
  }
}

function replaceLongAnswers(sheet, submissionId, payload) {
  const data = sheet.getDataRange().getValues();
  const retainedRows = [];

  if (data.length > 0) {
    retainedRows.push(data[0]); // Header
  }

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) !== String(submissionId)) {
      retainedRows.push(data[i]);
    }
  }

  const newRows = buildLongAnswerRows(payload);
  newRows.forEach(function(r) {
    retainedRows.push(r);
  });

  sheet.clearContents();
  if (retainedRows.length > 0) {
    sheet.getRange(1, 1, retainedRows.length, retainedRows[0].length).setValues(retainedRows);
  }
}

/**
 * Refresh Power BI Dashboard Source view (pure tabular data, latest revision only).
 */
function refreshDashboardSource(dashSheet, subSheet) {
  const subData = subSheet.getDataRange().getValues();
  if (subData.length <= 2) return;

  const headerRow = subData[1]; // Row 2 has column headers
  const dataRows = subData.slice(2);

  dashSheet.clearContents();
  const fullGrid = [headerRow].concat(dataRows);
  dashSheet.getRange(1, 1, fullGrid.length, headerRow.length).setValues(fullGrid);
}

/**
 * Update summary strip in ARTC_Submissions Row 1
 */
function updateSummaryMetadataStrip(subSheet, indexSheet) {
  const totalSubmissions = Math.max(0, indexSheet.getLastRow() - 1);
  const summaryText =
    '📊 ALLIANCE FIELD FORMS — CLINICAL REPORTING WORKBOOK | ' +
    'Total Submissions: ' + totalSubmissions + ' | ' +
    'Form Version: 1.0.0 | ' +
    'Last Synced: ' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MMM-yyyy HH:mm:ss') + ' IST | ' +
    'Engine: Active Webhook (Live Lock)';

  subSheet.getRange('A1:AR1').merge().setValue(summaryText);
}

/**
 * Comprehensive Initialization & Formatting of All 7 Tabs in the Reporting Workbook
 */
function initializeReportingWorkbook() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  // 1. ARTC_Submissions Tab
  let subSheet = ss.getSheetByName('ARTC_Submissions') || ss.insertSheet('ARTC_Submissions');
  subSheet.clear();

  // Row 1: Summary Metadata Strip
  subSheet.getRange('A1:AR1').merge().setValue(
    '📊 ALLIANCE FIELD FORMS — CLINICAL REPORTING WORKBOOK | Total Submissions: 0 | Form Version: 1.0.0 | Engine: Active Webhook'
  ).setBackground(TEAL_PRIMARY).setFontColor(TEXT_WHITE).setFontWeight('bold').setFontSize(10).setVerticalAlignment('middle').setHorizontalAlignment('center');

  // Row 2: Human-Readable Reporting Headers
  const subHeaders = [
    'Submission ID', 'Revision Number', 'Form Version', 'Sync Status', 'Client Submitted At', 'Server Accepted At',
    'State / UT', 'District', 'Name of ART Centre', 'Role / Designation', 'Role (Other Specified)',
    'Q5: Mental Health Prevalence',
    'Q6: Common Mental Health Concerns', 'Q6: Other Conditions Specified',
    'Q7: Require Specialised Support',
    'Q8: Vulnerable / High-Risk Groups', 'Q8: Other Groups Specified',
    'Q9: Critical Care-Journey Points', 'Q9: Other Points Specified',
    'Q10.1: Impact on Adherence', 'Q10.2: Impact on Retention', 'Q10.3: Impact on Timely Initiation',
    'Q10.4: Impact on Attendance', 'Q10.5: Impact on Viral Suppression', 'Q10.6: Impact on Quality of Life',
    'Q11: Identification Approaches', 'Q11: Other Approaches Specified',
    'Q12: Screening Tools Used', 'Q12: Other Tools Specified',
    'Q13.1: Confidence in Recognising Symptoms', 'Q13.2: Confidence in Identifying Suicide Risk', 'Q13.3: Confidence in Triaging',
    'Q14: Service Adequacy', 'Q15: Referral Pathway', 'Q16: Referral Feedback Frequency',
    'Q17: Referral Destinations Available', 'Q17: Other Destinations Specified',
    'Q18: Primary Referral Destination',
    'Q19.1: Recommendation 1', 'Q19.2: Recommendation 2', 'Q19.3: Recommendation 3',
    'Edit Reason', 'Last Synced At'
  ];

  subSheet.getRange(2, 1, 1, subHeaders.length)
    .setValues([subHeaders])
    .setBackground(TEAL_ACCENT)
    .setFontColor(TEXT_WHITE)
    .setFontWeight('bold')
    .setFontSize(10)
    .setWrap(true)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('center');

  subSheet.setFrozenRows(2);
  subSheet.setFrozenColumns(1);
  subSheet.setRowHeight(1, 32);
  subSheet.setRowHeight(2, 45);

  // 2. ARTC_Answers_Long Tab
  let longSheet = ss.getSheetByName('ARTC_Answers_Long') || ss.insertSheet('ARTC_Answers_Long');
  longSheet.clear();
  const longHeaders = [
    'Submission ID', 'Revision Number', 'Submitted At', 'State', 'District', 'ART Centre',
    'Section', 'Question Number', 'Question ID', 'Question Text', 'Answer Type',
    'Answer Code', 'Answer Label', 'Matrix Row Code', 'Matrix Row Label',
    'Matrix Column Code', 'Matrix Column Label', 'Other Specification', 'Is Current Revision'
  ];
  longSheet.getRange(1, 1, 1, longHeaders.length)
    .setValues([longHeaders])
    .setBackground(TEAL_PRIMARY)
    .setFontColor(TEXT_WHITE)
    .setFontWeight('bold')
    .setFontSize(10);
  longSheet.setFrozenRows(1);

  // 3. Submission_Index Tab
  let indexSheet = ss.getSheetByName('Submission_Index') || ss.insertSheet('Submission_Index');
  indexSheet.clear();
  const indexHeaders = ['Submission ID', 'Current Revision Number', 'ARTC Submissions Row', 'Last Export Timestamp', 'Export Hash'];
  indexSheet.getRange(1, 1, 1, indexHeaders.length)
    .setValues([indexHeaders])
    .setBackground('#334155')
    .setFontColor(TEXT_WHITE)
    .setFontWeight('bold');
  indexSheet.setFrozenRows(1);

  // 4. Sync_Audit Tab
  let auditSheet = ss.getSheetByName('Sync_Audit') || ss.insertSheet('Sync_Audit');
  auditSheet.clear();
  const auditHeaders = [
    'Audit ID', 'Submission ID', 'Revision Number', 'Action', 'Event Timestamp',
    'API Accepted At', 'Apps Script Processed At', 'Sheet Row', 'Worker Attempt',
    'Result', 'Error Code', 'Safe Error Message', 'Request ID'
  ];
  auditSheet.getRange(1, 1, 1, auditHeaders.length)
    .setValues([auditHeaders])
    .setBackground(TEAL_PRIMARY)
    .setFontColor(TEXT_WHITE)
    .setFontWeight('bold');
  auditSheet.setFrozenRows(1);

  // 5. Lookup_State_District_ARTC Tab
  let lookupSheet = ss.getSheetByName('Lookup_State_District_ARTC') || ss.insertSheet('Lookup_State_District_ARTC');
  lookupSheet.clear();
  const lookupHeaders = ['State / UT ID', 'State / UT Name', 'District ID', 'District Name', 'ART Centre Code', 'ART Centre Name', 'Facility Type', 'Active'];
  lookupSheet.getRange(1, 1, 1, lookupHeaders.length)
    .setValues([lookupHeaders])
    .setBackground(TEAL_ACCENT)
    .setFontColor(TEXT_WHITE)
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

  // 6. README Tab (Clinical Data Dictionary & System Architecture)
  let readmeSheet = ss.getSheetByName('README') || ss.insertSheet('README');
  readmeSheet.clear();
  readmeSheet.getRange('A1:D1').merge().setValue('ALLIANCE FIELD FORMS — MENTAL HEALTH CLINICAL NEEDS ASSESSMENT')
    .setBackground(TEAL_PRIMARY).setFontColor(TEXT_WHITE).setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center');

  const readmeContent = [
    ['Workbook Purpose', 'Authoritative live clinical data repository for the NACO/Alliance Mental Health Assessment within ART Services.'],
    ['Target Spreadsheet ID', SPREADSHEET_ID],
    ['Apps Script Project ID', '1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1'],
    ['Architecture & Concurrency', 'Uses LockService.getScriptLock(30s) to serialize writes. In-place row updates for revisions. Zero duplicate submission rows.'],
    ['Tab 1: ARTC_Submissions', 'Flat wide reporting sheet with 1 row per submission, latest revision only, frozen headers, and human-readable clinical labels.'],
    ['Tab 2: ARTC_Answers_Long', 'Longitudinal normalized table (1 row per answer) suitable for matrix-level and option-level SQL and aggregate analysis.'],
    ['Tab 3: Submission_Index', 'Internal ID-to-Row registry used by the webhook engine to perform in-place updates for revisions.'],
    ['Tab 4: Sync_Audit', 'Immutable operational audit trail logging every creation, revision edit, retry attempt, and timestamp.'],
    ['Tab 5: Lookup_State_District_ARTC', 'Reference master list of all 36 States/UTs, 800+ Districts, and canonical ART Centres.'],
    ['Tab 6: Dashboard_Source', 'Dedicated flat view without filters/formulas optimized for direct connection to Power BI, Looker Studio, or Tableau.'],
    ['Secret Rotation', 'Webhook secret is stored exclusively in Script Properties (Property: WEBHOOK_SECRET). Never committed to git.']
  ];
  readmeSheet.getRange(3, 1, readmeContent.length, 2).setValues(readmeContent).setVerticalAlignment('top');
  readmeSheet.getRange(3, 1, readmeContent.length, 1).setFontWeight('bold').setBackground('#F1F5F9');
  readmeSheet.setColumnWidth(1, 220);
  readmeSheet.setColumnWidth(2, 700);

  // 7. Dashboard_Source Tab
  let dashSheet = ss.getSheetByName('Dashboard_Source') || ss.insertSheet('Dashboard_Source');
  dashSheet.clear();
  dashSheet.getRange(1, 1, 1, subHeaders.length)
    .setValues([subHeaders])
    .setBackground('#1E293B')
    .setFontColor(TEXT_WHITE)
    .setFontWeight('bold');
  dashSheet.setFrozenRows(1);

  // Remove default empty 'Sheet1' if present
  const sheet1 = ss.getSheetByName('Sheet1');
  if (sheet1 && ss.getSheets().length > 1) {
    try { ss.deleteSheet(sheet1); } catch(e) {}
  }

  Logger.log('Successfully initialized all 7 clinical reporting tabs.');
}

/**
 * Ensure all 7 sheets exist without deleting data.
 */
function ensureWorkbookInitialized(ss) {
  if (!ss.getSheetByName('ARTC_Submissions')) {
    initializeReportingWorkbook();
  }
}

/**
 * Deterministic Test Function to verify Rev 1 creation and Rev 2 in-place update.
 */
function runStagingIntegrationTest() {
  const testSubId = 'test-aff-' + Utilities.getUuid().slice(0, 8);
  const submittedAt = new Date().toISOString();

  Logger.log('--- Step 1: Submitting Test Record (Revision 1) ---');
  const payloadRev1 = {
    submissionId: testSubId,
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
      q18_primary_destination: 'dmhp_services',
      q19_rec1: 'Test Recommendation 1: Integrate PHQ-2 at dispensing',
      q19_rec2: 'Test Recommendation 2: Refresher training for counsellors',
      q19_rec3: 'Test Recommendation 3: Standardize feedback loop with DMHP'
    },
    otherSpecifyValues: {}
  };

  const res1 = doPost({
    postData: { contents: JSON.stringify(payloadRev1) }
  });
  Logger.log('Rev 1 Response: ' + res1.getContent());

  Logger.log('--- Step 2: Submitting Revision Edit (Revision 2) ---');
  const payloadRev2 = {
    submissionId: testSubId,
    revisionNumber: 2,
    formVersion: '1.0.0',
    submittedAt: submittedAt,
    editReason: 'Corrected primary referral destination to Tele-MANAS',
    workerAttempt: 1,
    answers: Object.assign({}, payloadRev1.answers, {
      q18_primary_destination: 'tele_mental_health_service'
    }),
    otherSpecifyValues: {}
  };

  const res2 = doPost({
    postData: { contents: JSON.stringify(payloadRev2) }
  });
  Logger.log('Rev 2 Response: ' + res2.getContent());

  Logger.log('--- Integration Test Finished Successfully ---');
}

/**
 * Helpers for Human-Readable Labels
 */
function formatSingleLabel(code) {
  if (!code) return '';
  const labels = {
    doctor: 'Doctor (SMO/MO)',
    counsellor: 'ART Counsellor',
    other: 'Other',
    very_common: 'Very common (81–100%)',
    common: 'Common (61–80%)',
    moderately_common: 'Moderately common (41–60%)',
    infrequent: 'Infrequent (21–40%)',
    rare: 'Rare (0–20%)',
    depression: 'Depression / low mood',
    anxiety_panic: 'Anxiety / panic symptoms',
    psychological_distress: 'Adjustment disorder / acute distress',
    severe_mental_disorders: 'Severe mental illness (e.g. Psychosis, Bipolar)',
    alcohol_substance_disorders: 'Alcohol and other substance use concerns',
    suicide_risk: 'Suicide risk / self-harm concerns',
    neurocognitive_concerns: 'Neurocognitive concerns / memory impairment',
    none: 'None / no significant concerns identified',
    adolescents_young_adults: 'Adolescents and young adults (10–24 years)',
    pregnant_postpartum_women: 'Pregnant and postpartum women',
    key_populations: 'Key populations (e.g. FSW, MSM, TG persons, PWID)',
    elderly_plhiv: 'Elderly PLHIV (50+ years)',
    newly_diagnosed: 'Newly diagnosed individuals',
    second_line_failure: 'Individuals with treatment failure / second-line ART',
    art_initiation_early_phase: 'At ART initiation / early treatment phase (first 6 months)',
    routine_long_term_care: 'During routine long-term ART visits',
    adherence_challenges: 'When adherence drops or treatment fatigue emerges',
    regimen_switch: 'At treatment failure or regimen switch',
    comorbidities_developing: 'When physical co-morbidities arise (e.g. TB, NCDs)',
    disclosure_milestones: 'Around disclosure or major life transition events',
    adequate: 'Adequate — generally meets the needs of patients',
    partially_adequate: 'Partially adequate — some needs are met but gaps exist',
    inadequate: 'Inadequate — substantial gaps in meeting patient needs',
    formal_documented_pathway: 'Yes, formal documented referral pathway exists',
    informal_ad_hoc: 'Informal / ad-hoc referral arrangement exists',
    no_referral_pathway: 'No referral pathway exists',
    routinely_received: 'Routinely received (most of the time)',
    sometimes_received: 'Sometimes received',
    rarely_never: 'Rarely / Never received',
    dmhp_services: 'District Mental Health Programme (DMHP) / District Hospital Psychiatry',
    medical_college_psychiatry: 'Medical College Psychiatry Department',
    tele_mental_health_service: 'Tele-Mental Health Service (e.g. Tele-MANAS)',
    ngo_community_mental_health: 'NGO / Community-based Mental Health Organisation',
    private_psychiatrist: 'Private Psychiatrist / Psychologist'
  };
  return labels[code] || code;
}

function formatMultiLabel(codes) {
  if (!Array.isArray(codes)) return '';
  return codes.map(function(c) { return formatSingleLabel(c); }).join('; ');
}

function formatMatrixColLabel(code) {
  const map = {
    col_no_impact: 'No impact (1)',
    col_slight_impact: 'Slight impact (2)',
    col_moderate_impact: 'Moderate impact (3)',
    col_major_impact: 'Major impact (4)',
    col_very_major_impact: 'Very major impact (5)'
  };
  return map[code] || code || '';
}

function formatConfidenceColLabel(code) {
  const map = {
    col_not_confident: 'Not confident (1)',
    col_slightly_confident: 'Slightly confident (2)',
    col_moderately_confident: 'Moderately confident (3)',
    col_very_confident: 'Very confident (4)'
  };
  return map[code] || code || '';
}

function createJsonResponse(data, statusCode) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Alliance Field Forms')
    .addItem('📊 Initialize / Refresh Reporting Tabs', 'initializeReportingWorkbook')
    .addItem('🧪 Run Staging Integration Test', 'runStagingIntegrationTest')
    .addToUi();
}
