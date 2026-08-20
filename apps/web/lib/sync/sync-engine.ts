import { db } from '../db/database';
import { checkApiReachability, getApiBaseUrl } from './reachability';
import { calculateBackoffWithJitter } from './backoff';
import { LookupService } from '../lookups/lookup-service';
import type { SubmissionQueueItem } from '@aff/form-schema';

export class ClientSyncEngine {
  private static isSyncing = false;

  /**
   * Run synchronization cycle for all eligible queued items.
   */
  static async processQueue(): Promise<{
    processed: number;
    synced: number;
    failed: number;
  }> {
    if (this.isSyncing) {
      console.log('[SyncEngine] Sync cycle already in progress, skipping.');
      return { processed: 0, synced: 0, failed: 0 };
    }

    this.isSyncing = true;
    let processed = 0;
    let synced = 0;
    let failed = 0;

    try {
      // 1. Verify reachability before making state mutations
      const reachability = await checkApiReachability();
      if (!reachability.isReachable) {
        console.log('[SyncEngine] Backend unreachable, holding local queue:', reachability.error);
        return { processed: 0, synced: 0, failed: 0 };
      }

      // 2. Fetch items ready to sync or retryable failures
      const pendingItems = await db.submissionQueue
        .filter(
          (item) =>
            item.status === 'ready_to_sync' || item.status === 'failed_retryable',
        )
        .toArray();

      for (const item of pendingItems) {
        processed++;
        const success = await this.syncSingleItem(item);
        if (success) {
          synced++;
        } else {
          failed++;
        }
      }
    } finally {
      this.isSyncing = false;
    }

    return { processed, synced, failed };
  }

  /**
   * Synchronize an individual queue item with idempotency and dual-status tracking.
   */
  static async syncSingleItem(item: SubmissionQueueItem): Promise<boolean> {
    const now = new Date().toISOString();

    // Mark as syncing in local database
    await db.submissionQueue.update(item.localId, {
      status: 'syncing',
      serverStatus: 'syncing',
      sheetsStatus: 'exporting',
      lastAttemptAt: now,
      updatedAt: now,
    });

    try {
      // Resolve exact verbatim human-readable option labels
      const answerLabels =
        item.answerLabels ||
        LookupService.resolveAnswerLabels(item.payload, item.otherSpecifyValues);

      const payload = {
        submissionId: item.submissionId,
        idempotencyKey: item.idempotencyKey,
        formId: item.formId,
        formVersion: item.formVersion,
        lookupDatasetVersion: item.lookupDatasetVersion,
        answers: item.payload,
        answerLabels,
        otherSpecifyValues: item.otherSpecifyValues || {},
        clientSubmittedAt: item.createdAt,
        revisionNumber: item.revisionNumber || 1,
        editReason: item.editReason,
        deviceMetadata: {
          userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Node/Client',
          platform: typeof navigator !== 'undefined' ? navigator.platform : 'Unknown',
          appVersion: '1.0.0',
        },
      };

      const apiBase = getApiBaseUrl();
      let res: Response | null = null;

      // 1. Try external API if configured
      if (apiBase && apiBase !== '') {
        try {
          const endpoint =
            item.revisionNumber && item.revisionNumber > 1
              ? `${apiBase}/v1/submissions/${item.submissionId}/revisions`
              : `${apiBase}/v1/submissions`;
          res = await fetch(endpoint, {
            method: item.revisionNumber && item.revisionNumber > 1 ? 'PUT' : 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Idempotency-Key': item.idempotencyKey,
            },
            body: JSON.stringify(payload),
          });
        } catch {
          res = null;
        }
      }

      // 2. If no external API configured or external attempt failed, use same-origin serverless route
      if (!res || !res.ok) {
        try {
          const sameOriginRes = await fetch('/v1/submissions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Idempotency-Key': item.idempotencyKey,
            },
            body: JSON.stringify(payload),
          });
          if (sameOriginRes.ok || !res) {
            res = sameOriginRes;
          }
        } catch {
          // Both failed; error handling continues below
        }
      }

      if (!res) {
        throw new Error('Unable to establish network connection with server.');
      }

      const data = (await res.json().catch(() => ({}))) as any;

      if (res.ok) {
        // Identity assertion check
        if (data.submissionId && data.submissionId !== item.submissionId) {
          throw new Error(
            `Identity assertion failure: Server returned mismatched submissionId (${data.submissionId} != ${item.submissionId})`,
          );
        }

        const serverStatus = data.serverStatus || 'accepted';
        const sheetsStatus = data.sheetsStatus || 'pending';
        const sheetRow = data.sheetRow;

        // Update local record with dual statuses
        await db.submissionQueue.update(item.localId, {
          status: sheetsStatus === 'exported' ? 'synced' : 'ready_to_sync',
          serverStatus,
          sheetsStatus,
          sheetRow,
          lastSheetsError: data.sheetsError,
          serverAcceptedAt: data.canonicalAcceptedAt || now,
          updatedAt: new Date().toISOString(),
          lastErrorCode: undefined,
          lastSafeErrorMessage: undefined,
        });

        await db.syncEvents.add({
          occurredAt: new Date().toISOString(),
          type: 'submission_success',
          submissionId: item.submissionId,
          status: sheetsStatus === 'exported' ? 'synced' : 'ready_to_sync',
          message:
            item.revisionNumber && item.revisionNumber > 1
              ? `Synced Revision ${item.revisionNumber} — Server: ${serverStatus}, Sheets: ${sheetsStatus}${sheetRow ? ` (Row ${sheetRow})` : ''}`
              : `Synced Submission — Server: ${serverStatus}, Sheets: ${sheetsStatus}${sheetRow ? ` (Row ${sheetRow})` : ''}`,
        });

        return true;
      }

      // Handle 4xx Client Errors (Validation / Auth / Unsupported Schema)
      if (res.status >= 400 && res.status < 500) {
        const errorMsg = (data as any).message || 'Submission requires attention';
        await db.submissionQueue.update(item.localId, {
          status: 'failed_requires_attention',
          lastErrorCode: `HTTP_${res.status}`,
          lastSafeErrorMessage: `Server rejected submission: ${errorMsg}. Please verify your details or sign in again.`,
          updatedAt: new Date().toISOString(),
        });

        await db.syncEvents.add({
          occurredAt: new Date().toISOString(),
          type: 'submission_failure',
          submissionId: item.submissionId,
          status: 'failed_requires_attention',
          message: `Submission rejected with HTTP ${res.status}: ${errorMsg}`,
        });

        return false;
      }

      // Handle 5xx Server Errors (Transient / Server outage)
      throw new Error(`Server returned status ${res.status}`);
    } catch (err: any) {
      const retryCount = item.retryCount + 1;
      const backoffMs = calculateBackoffWithJitter(retryCount);

      await db.submissionQueue.update(item.localId, {
        status: 'failed_retryable',
        retryCount,
        lastErrorCode: 'NETWORK_OR_SERVER_ERROR',
        lastSafeErrorMessage:
          'Could not sync yet. Your saved response is safe on this device and will automatically sync when connection stabilizes.',
        updatedAt: new Date().toISOString(),
      });

      await db.syncEvents.add({
        occurredAt: new Date().toISOString(),
        type: 'submission_failure',
        submissionId: item.submissionId,
        status: 'failed_retryable',
        message: `Transient sync failure (attempt #${retryCount}). Next retry in ~${Math.round(backoffMs / 1000)}s: ${err.message}`,
      });

      return false;
    }
  }
}
