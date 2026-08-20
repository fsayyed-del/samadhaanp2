import { GoogleSheetsAdapter } from './sheets-adapter';

const API_BASE = process.env.API_URL || 'http://localhost:3001';
const POLL_INTERVAL_MS = 5000;

export async function runWorkerCycle(): Promise<number> {
  try {
    // 1. Fetch pending export jobs from API outbox
    const res = await fetch(`${API_BASE}/v1/admin/export-jobs`, {
      headers: {
        'x-user-id': 'worker-daemon',
        'x-user-role': 'administrator',
      },
    });
    if (!res.ok) {
      console.log('[ExportWorker] API outbox unreachable, waiting for next tick.');
      return 0;
    }

    const { exportJobs = [] } = (await res.json()) as any;
    const pendingJobs = exportJobs.filter(
      (j: any) => j.status === 'pending' || j.status === 'failed_retryable',
    );

    for (const job of pendingJobs) {
      // 2. Fetch full submission record
      const subRes = await fetch(`${API_BASE}/v1/submissions/${job.submissionId}`, {
        headers: {
          'x-user-id': 'worker-daemon',
          'x-user-role': 'administrator',
        },
      });
      if (!subRes.ok) continue;

      const subData = (await subRes.json()) as any;

      try {
        console.log(`[ExportWorker] Processing export job ${job.jobId} for submission ${job.submissionId}...`);
        await GoogleSheetsAdapter.exportSubmission(subData, subData.serverAcceptedAt);
        console.log(`[ExportWorker] Successfully exported submission ${job.submissionId} to Google Sheets.`);
      } catch (err: any) {
        console.error(`[ExportWorker] Export error for job ${job.jobId}:`, err.message);
      }
    }

    return pendingJobs.length;
  } catch (err) {
    console.error('[ExportWorker] Poll cycle error:', err);
    return 0;
  }
}

// Start worker daemon loop if executed directly
if ((import.meta as any).main || process.env.RUN_STANDALONE === 'true') {
  console.log('[ExportWorker] Google Sheets Export Worker started.');
  setInterval(runWorkerCycle, POLL_INTERVAL_MS);
}
