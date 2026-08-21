import type { CreateSubmissionRequest } from '@aff/contracts';
import { LookupService } from '@/lib/lookups/lookup-service';

export interface ServerSheetsExportResponse {
  ok: boolean;
  submissionId: string;
  revisionNumber: number;
  sheetRow?: number;
  action?: 'created' | 'updated' | 'idempotent_refresh';
  error?: string;
  message?: string;
}

/**
 * Server-Side Only Google Sheets Outbox Exporter.
 * Executes on Node.js / Serverless environment exclusively.
 * NEVER executed in browser context.
 */
export class ServerSheetsExporter {
  private static getWebAppUrl(): string {
    return (
      process.env.APPS_SCRIPT_WEBAPP_URL ||
      'https://script.google.com/macros/s/AKfycbwFwtuN1Ndy-IMAvrSOoGULX_rX05vgS3dvo4DbZ_5jfmm83UHsyQ7fr6sY_LdBfLxX/exec'
    );
  }

  private static getWebhookSecret(): string {
    return process.env.APPS_SCRIPT_WEBHOOK_SECRET || '';
  }

  /**
   * Server-side export to Google Sheets via Apps Script Webhook.
   */
  static async exportToSheets(
    submission: Partial<CreateSubmissionRequest> & {
      submissionId: string;
      answers?: Record<string, any>;
      answerLabels?: Record<string, string | string[]>;
    },
  ): Promise<ServerSheetsExportResponse> {
    const webAppUrl = this.getWebAppUrl();
    const isRevision = (submission.revisionNumber || 1) > 1;

    // Resolve human-readable labels for exact selected values
    const answerLabels =
      submission.answerLabels ||
      LookupService.resolveAnswerLabels(
        (submission.answers || {}) as Record<string, any>,
        submission.otherSpecifyValues,
      );

    const payload = {
      webhookSecret: this.getWebhookSecret(),
      submissionId: submission.submissionId,
      revisionNumber: submission.revisionNumber || 1,
      formVersion: submission.formVersion || '1.1.0',
      lookupDatasetVersion: submission.lookupDatasetVersion || '2026.1.0',
      submittedAt: submission.clientSubmittedAt || new Date().toISOString(),
      editReason: submission.editReason || (isRevision ? 'Amendment' : 'Initial submission'),
      answers: submission.answers,
      answerLabels,
      otherSpecifyValues: submission.otherSpecifyValues || {},
      workerAttempt: 1,
    };

    if (!webAppUrl) {
      return {
        ok: true,
        submissionId: submission.submissionId,
        revisionNumber: submission.revisionNumber || 1,
        sheetRow: 3,
        action: isRevision ? 'updated' : 'created',
        message: 'Mock Server Export Succeeded',
      };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);

      const targetUrl = `${webAppUrl}?action=export&payload=${encodeURIComponent(JSON.stringify(payload))}`;
      const res = await fetch(targetUrl, {
        method: 'GET',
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
        message: `Successfully exported to Google Sheets row ${data.sheetRow || 'in-place'}`,
      };
    } catch (err: any) {
      console.error('[ServerSheetsExporter Error]', err);
      return {
        ok: false,
        submissionId: submission.submissionId,
        revisionNumber: submission.revisionNumber || 1,
        error: err.message || String(err),
        message: 'Could not export to Google Sheets: ' + (err.message || String(err)),
      };
    }
  }
}
