import type { CreateSubmissionRequest } from '@aff/contracts';
import { LookupService } from '../lookups/lookup-service';

export interface SheetsExportResponse {
  ok: boolean;
  submissionId: string;
  revisionNumber: number;
  sheetRow?: number;
  action?: 'created' | 'updated' | 'idempotent_refresh';
  error?: string;
  message?: string;
}

export class SheetsExportService {
  private static defaultWebAppUrl =
    process.env.APPS_SCRIPT_WEBAPP_URL ||
    'https://script.google.com/macros/s/AKfycbwFwtuN1Ndy-IMAvrSOoGULX_rX05vgS3dvo4DbZ_5jfmm83UHsyQ7fr6sY_LdBfLxX/exec';
  private static webhookSecret = process.env.APPS_SCRIPT_WEBHOOK_SECRET || '';

  /**
   * Synchronously export or amend a submission in Google Sheets via Apps Script Webhook.
   */
  static async exportToSheets(
    submission: CreateSubmissionRequest & { answerLabels?: Record<string, string | string[]> },
    customUrl?: string,
  ): Promise<SheetsExportResponse> {
    const webAppUrl = customUrl || this.defaultWebAppUrl;
    const isRevision = (submission.revisionNumber || 1) > 1;

    // 1. Resolve human-readable labels for exact selected values
    const answerLabels =
      submission.answerLabels ||
      LookupService.resolveAnswerLabels(submission.answers, submission.otherSpecifyValues);

    const payload = {
      webhookSecret: this.webhookSecret,
      submissionId: submission.submissionId,
      revisionNumber: submission.revisionNumber || 1,
      formVersion: submission.formVersion || '1.0.0',
      lookupDatasetVersion: submission.lookupDatasetVersion || '2026.1.0',
      submittedAt: submission.clientSubmittedAt || new Date().toISOString(),
      editReason: submission.editReason || (isRevision ? 'Amendment' : 'Initial submission'),
      answers: submission.answers,
      answerLabels,
      otherSpecifyValues: submission.otherSpecifyValues || {},
      workerAttempt: 1,
    };

    // If no live WebApp URL is configured (e.g. unit test runner without internet), return mock success
    if (!webAppUrl || webAppUrl === '') {
      return {
        ok: true,
        submissionId: submission.submissionId,
        revisionNumber: submission.revisionNumber || 1,
        sheetRow: 3,
        action: isRevision ? 'updated' : 'created',
        message: 'Mock Sheets Sync Succeeded',
      };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

      const res = await fetch(webAppUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
        redirect: 'follow',
      });

      clearTimeout(timeoutId);

      const data = (await res.json().catch(() => null)) as any;

      if (!data || !data.ok) {
        throw new Error(data?.message || data?.error || `Apps Script returned HTTP ${res.status}`);
      }

      // Assert submission identity parity
      if (data.submissionId && data.submissionId !== submission.submissionId) {
        throw new Error(
          `Security / Integrity Error: Apps Script returned mismatched submissionId (${data.submissionId} != ${submission.submissionId})`,
        );
      }

      return {
        ok: true,
        submissionId: data.submissionId || submission.submissionId,
        revisionNumber: data.revisionNumber || submission.revisionNumber || 1,
        sheetRow: data.sheetRow,
        action: data.action || (isRevision ? 'updated' : 'created'),
        message: `Successfully synchronized to Google Sheets row ${data.sheetRow || 'in-place'}`,
      };
    } catch (err: any) {
      console.error('[SheetsExportService Error]', err);
      return {
        ok: false,
        submissionId: submission.submissionId,
        revisionNumber: submission.revisionNumber || 1,
        error: err.message,
        message: `Google Sheets export failed: ${err.message}`,
      };
    }
  }
}
