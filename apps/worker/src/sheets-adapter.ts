import { SubmissionReportingMapper } from './mapper';
import type { CreateSubmissionRequest } from '@aff/contracts';

export interface SheetsExportResult {
  success: boolean;
  rowNumber?: number;
  message?: string;
  action?: 'created' | 'updated';
}

export class GoogleSheetsAdapter {
  private static webAppUrl = process.env.APPS_SCRIPT_WEBAPP_URL;
  private static webhookSecret = process.env.APPS_SCRIPT_WEBHOOK_SECRET;

  /**
   * Export or update submission in Google Sheets via Google Apps Script Webhook.
   * Supports real-time in-place row updates for revisions and append for new records.
   */
  static async exportSubmission(
    submission: CreateSubmissionRequest,
    serverAcceptedAt?: string,
  ): Promise<SheetsExportResult> {
    const flatRow = SubmissionReportingMapper.mapToFlatRow(submission, serverAcceptedAt);
    const longRows = SubmissionReportingMapper.mapToLongRows(submission);
    const isRevision = (submission.revisionNumber || 1) > 1;

    // If running in development without live deployed Apps Script Web App URL, simulate clean sync
    if (!this.webAppUrl) {
      console.log(
        `[SheetsWorker Mock AppsScript] ${
          isRevision ? 'Updated existing' : 'Idempotently exported'
        } submission ${submission.submissionId} (Rev ${submission.revisionNumber || 1})`,
      );
      return {
        success: true,
        rowNumber: 42,
        action: isRevision ? 'updated' : 'created',
        message: isRevision ? 'Updated existing row (Mock Mode)' : 'Exported (Mock Mode)',
      };
    }

    try {
      const payload = {
        webhookSecret: this.webhookSecret,
        submissionId: submission.submissionId,
        revisionNumber: submission.revisionNumber || 1,
        formVersion: submission.formVersion,
        submittedAt: submission.clientSubmittedAt,
        editReason: submission.editReason || '',
        flatRow: Object.values(flatRow),
        longAnswers: longRows.map((r) => ({
          questionId: r.questionId,
          matrixRowCode: r.matrixRowCode,
          answerCode: r.answerCode,
          otherSpecifyText: r.otherSpecifyText,
          submittedAt: r.submittedAt,
        })),
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      const response = await fetch(this.webAppUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-Secret': this.webhookSecret || '',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Apps Script webhook responded with HTTP ${response.status}: ${errorText}`);
      }

      const result = (await response.json()) as any;
      if (!result.ok) {
        throw new Error(`Apps Script sync error: ${result.message || result.error || 'Unknown error'}`);
      }

      return {
        success: true,
        rowNumber: result.sheetRow,
        action: result.action || (isRevision ? 'updated' : 'created'),
        message: `Successfully synced to Google Sheet (Row ${result.sheetRow})`,
      };
    } catch (err: any) {
      console.error('[SheetsWorker AppsScript Error]', err);
      throw new Error(`Sheets export via Apps Script failed: ${err.message}`);
    }
  }
}
