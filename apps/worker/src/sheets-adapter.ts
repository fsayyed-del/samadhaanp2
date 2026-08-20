import { google } from 'googleapis';
import { SubmissionReportingMapper } from './mapper';
import type { CreateSubmissionRequest } from '@aff/contracts';

export class GoogleSheetsAdapter {
  private static spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

  /**
   * Export or update submission in Google Sheets reporting workbook.
   * If submission already exists in Submission_Index, updates the existing row in ARTC_Submissions
   * and logs the amendment in Sync_Audit rather than appending a duplicate row.
   */
  static async exportSubmission(
    submission: CreateSubmissionRequest,
    serverAcceptedAt?: string,
  ): Promise<{ success: boolean; rowNumber?: number; message?: string }> {
    const flatRow = SubmissionReportingMapper.mapToFlatRow(submission, serverAcceptedAt);
    const longRows = SubmissionReportingMapper.mapToLongRows(submission);

    // If running in development without live GCP service account, simulate clean idempotent export/update
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !this.spreadsheetId) {
      const isRevision = (submission.revisionNumber || 1) > 1;
      console.log(
        `[SheetsWorker Mock] ${isRevision ? 'Updated existing' : 'Idempotently exported'} submission ${submission.submissionId} (Rev ${submission.revisionNumber || 1}) in Sheets`,
      );
      return {
        success: true,
        rowNumber: 42,
        message: isRevision ? 'Updated existing row (Mock Mode)' : 'Exported (Mock Mode)',
      };
    }

    try {
      const auth = new google.auth.GoogleAuth({
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });
      const sheets = google.sheets({ version: 'v4', auth });

      // Step 1: Check Submission_Index for existing submission_id
      const indexRes = await sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: 'Submission_Index!A:B',
      });

      const indexRows = indexRes.data.values || [];
      const existingEntry = indexRows.find((row) => row[0] === submission.submissionId);

      if (existingEntry) {
        // Update existing row in ARTC_Submissions (In-place update, NO duplicates)
        const targetRow = existingEntry[1];
        await sheets.spreadsheets.values.update({
          spreadsheetId: this.spreadsheetId,
          range: `ARTC_Submissions!A${targetRow}:AE${targetRow}`,
          valueInputOption: 'USER_ENTERED',
          requestBody: {
            values: [Object.values(flatRow)],
          },
        });

        // Log edit in Sync_Audit
        try {
          await sheets.spreadsheets.values.append({
            spreadsheetId: this.spreadsheetId,
            range: 'Sync_Audit!A:F',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
              values: [
                [
                  submission.submissionId,
                  submission.revisionNumber || 2,
                  'submission_amended',
                  submission.editReason || 'User amendment',
                  submission.clientSubmittedAt,
                  new Date().toISOString(),
                ],
              ],
            },
          });
        } catch (auditErr: any) {
          console.warn('[SheetsWorker] Sync_Audit log note:', auditErr.message);
        }

        return { success: true, rowNumber: Number(targetRow), message: 'Updated existing row' };
      }

      // Step 2: Append new row to ARTC_Submissions
      const appendRes = await sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: 'ARTC_Submissions!A:AE',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [Object.values(flatRow)],
        },
      });

      const updatedRange = appendRes.data.updates?.updatedRange || 'A2';
      const newRowMatch = updatedRange.match(/A(\d+)/);
      const newRowNumber = newRowMatch ? Number(newRowMatch[1]) : indexRows.length + 1;

      // Step 3: Record in Submission_Index to guarantee idempotency on retries
      await sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: 'Submission_Index!A:B',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [[submission.submissionId, newRowNumber]],
        },
      });

      // Step 4: Append Long rows to ARTC_Answers_Long
      const longValues = longRows.map((r) => [
        r.submissionId,
        r.questionId,
        r.matrixRowCode || '',
        r.answerCode,
        r.otherSpecifyText || '',
        r.submittedAt,
      ]);

      await sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: 'ARTC_Answers_Long!A:F',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: longValues,
        },
      });

      return { success: true, rowNumber: newRowNumber };
    } catch (err: any) {
      console.error('[SheetsWorker] Google Sheets API error:', err);
      throw new Error(`Sheets export failed: ${err.message}`);
    }
  }
}
