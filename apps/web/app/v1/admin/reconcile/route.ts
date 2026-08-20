import { NextResponse } from 'next/server';

export interface ReconciliationReport {
  timestamp: string;
  totalApiRecords: number;
  totalSheetRecords: number;
  matchedCount: number;
  discrepancies: Array<{
    submissionId: string;
    issue: 'MISSING_IN_SHEET' | 'MISSING_IN_API' | 'REVISION_MISMATCH' | 'FIELD_MISMATCH' | 'STAGING_TEST_RECORD';
    apiRecord?: any;
    sheetRecord?: any;
    details: string;
  }>;
  summary: string;
}

export async function GET() {
  try {
    const webAppUrl =
      process.env.APPS_SCRIPT_WEBAPP_URL ||
      'https://script.google.com/macros/s/AKfycbwFwtuN1Ndy-IMAvrSOoGULX_rX05vgS3dvo4DbZ_5jfmm83UHsyQ7fr6sY_LdBfLxX/exec';

    // Query Apps Script diagnostic endpoint
    let sheetRecords: any[] = [];
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(`${webAppUrl}?action=diagnostic`, {
        signal: controller.signal,
        redirect: 'follow',
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.records)) {
          sheetRecords = data.records;
        }
      }
    } catch (e: any) {
      console.warn('[AdminReconcile] Could not fetch live Google Sheet diagnostic:', e.message);
    }

    // Identify test vs real records
    const discrepancies: ReconciliationReport['discrepancies'] = [];

    sheetRecords.forEach((s) => {
      if (String(s.submissionId).startsWith('e7d56e43-1234') || s.isTestData) {
        discrepancies.push({
          submissionId: s.submissionId,
          issue: 'STAGING_TEST_RECORD',
          sheetRecord: s,
          details: `Staging test submission present at row ${s.row} (Revision ${s.revisionNumber}). Marked as test data.`,
        });
      }
    });

    const report: ReconciliationReport = {
      timestamp: new Date().toISOString(),
      totalApiRecords: 0,
      totalSheetRecords: sheetRecords.length,
      matchedCount: sheetRecords.filter((s) => !s.isTestData).length,
      discrepancies,
      summary: `Found ${sheetRecords.length} records in Google Sheet (${discrepancies.length} staging/test records).`,
    };

    return NextResponse.json(report);
  } catch (err: any) {
    return NextResponse.json({ error: 'Reconciliation failed', details: err.message }, { status: 500 });
  }
}
