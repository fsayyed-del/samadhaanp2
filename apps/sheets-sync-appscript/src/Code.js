/**
 * Alliance Field Forms — Real-Time Google Sheets Sync Webhook
 * Spreadsheet: https://docs.google.com/spreadsheets/d/1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4/edit
 * Project ID: 1nNQoeaZYeDZuH_1eqhocZfp92_LXTYlG4DWrLH9aW48iSBeTZ0R0W4b1
 */

const SPREADSHEET_ID = '1SRf2kRKmQoQbE0MiTdV-p1JMevxCg15of5_2_3mdas4';
const VERSION = '1.0.0';

/**
 * Handle GET requests for health check and reachability verification.
 */
function doGet(e) {
  const response = {
    ok: true,
    version: VERSION,
    spreadsheetId: SPREADSHEET_ID,
    timestamp: new Date().toISOString(),
    status: 'online',
  };

  return ContentService.createTextOutput(JSON.stringify(response)).setMimeType(
    ContentService.MimeType.JSON
  );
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
          message: 'Invalid or missing X-Webhook-Secret.',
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
    const flatRowValues = Array.isArray(payload.flatRow)
      ? payload.flatRow
      : typeof payload.flatRow === 'object'
      ? Object.values(payload.flatRow)
      : [];

    const longAnswers = Array.isArray(payload.longAnswers) ? payload.longAnswers : [];

    // 3. Open Spreadsheet & Ensure Required Sheets Exist
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const indexSheet = getOrCreateSheet(ss, 'Submission_Index', ['submission_id', 'sheet_row']);
    const submissionsSheet = getOrCreateSheet(ss, 'ARTC_Submissions');
    const answersLongSheet = getOrCreateSheet(ss, 'ARTC_Answers_Long', [
      'submission_id',
      'question_id',
      'matrix_row_code',
      'answer_code',
      'other_specify_text',
      'submitted_at',
    ]);
    const auditSheet = getOrCreateSheet(ss, 'Sync_Audit', [
      'submission_id',
      'revision_number',
      'action',
      'reason',
      'submitted_at',
      'synced_at',
    ]);

    // 4. Check Submission_Index for Existing Entry
    const indexData = indexSheet.getDataRange().getValues();
    let existingRowIndex = -1;

    for (let r = 1; r < indexData.length; r++) {
      if (String(indexData[r][0]) === String(submissionId)) {
        existingRowIndex = Number(indexData[r][1]);
        break;
      }
    }

    let action = 'created';
    let targetRow = existingRowIndex;

    if (existingRowIndex > 0) {
      // IN-PLACE UPDATE for Revisions (Revision >= 2)
      action = 'updated';
      if (flatRowValues.length > 0) {
        submissionsSheet
          .getRange(targetRow, 1, 1, flatRowValues.length)
          .setValues([flatRowValues]);
      }

      // Update / Replace rows in ARTC_Answers_Long
      replaceLongAnswers(answersLongSheet, submissionId, longAnswers, submittedAt);
    } else {
      // NEW SUBMISSION INSERTION (Revision 1)
      action = 'created';
      if (flatRowValues.length > 0) {
        submissionsSheet.appendRow(flatRowValues);
        targetRow = submissionsSheet.getLastRow();
      } else {
        targetRow = submissionsSheet.getLastRow() + 1;
      }

      // Record in Submission_Index
      indexSheet.appendRow([submissionId, targetRow]);

      // Append rows in ARTC_Answers_Long
      if (longAnswers.length > 0) {
        const rowsToAppend = longAnswers.map(function (item) {
          return [
            submissionId,
            item.questionId || '',
            item.matrixRowCode || '',
            item.answerCode || '',
            item.otherSpecifyText || '',
            submittedAt,
          ];
        });
        answersLongSheet
          .getRange(answersLongSheet.getLastRow() + 1, 1, rowsToAppend.length, 6)
          .setValues(rowsToAppend);
      }
    }

    // 5. Append Audit Record to Sync_Audit
    auditSheet.appendRow([
      submissionId,
      revisionNumber,
      action,
      editReason || (action === 'created' ? 'Initial submission' : 'Revision edit'),
      submittedAt,
      new Date().toISOString(),
    ]);

    // Flush spreadsheet cache to guarantee persistence
    SpreadsheetApp.flush();

    return createJsonResponse({
      ok: true,
      submissionId: submissionId,
      revisionNumber: revisionNumber,
      sheetRow: targetRow,
      action: action,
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
 * Replace existing long answer rows for a submission in ARTC_Answers_Long
 */
function replaceLongAnswers(sheet, submissionId, newLongAnswers, submittedAt) {
  const data = sheet.getDataRange().getValues();
  const retainedRows = [];

  // Header
  if (data.length > 0) {
    retainedRows.push(data[0]);
  }

  // Retain rows not matching this submissionId
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) !== String(submissionId)) {
      retainedRows.push(data[i]);
    }
  }

  // Add updated long rows
  for (let j = 0; j < newLongAnswers.length; j++) {
    const item = newLongAnswers[j];
    retainedRows.push([
      submissionId,
      item.questionId || '',
      item.matrixRowCode || '',
      item.answerCode || '',
      item.otherSpecifyText || '',
      submittedAt,
    ]);
  }

  sheet.clearContents();
  if (retainedRows.length > 0) {
    sheet.getRange(1, 1, retainedRows.length, retainedRows[0].length).setValues(retainedRows);
  }
}

/**
 * Helper to ensure a sheet tab exists with default headers.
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
 * Helper to produce standard JSON output.
 */
function createJsonResponse(data, statusCode) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Utility function to set or rotate the Webhook Secret in Script Properties.
 * Run this function directly from the Apps Script Editor or set in Project Settings.
 */
function setWebhookSecret(secretValue) {
  const secret = secretValue || 'aff-webhook-live-prod-2026';
  PropertiesService.getScriptProperties().setProperty('WEBHOOK_SECRET', secret);
  Logger.log('Webhook secret successfully configured in Script Properties.');
}
