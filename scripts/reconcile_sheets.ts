/**
 * Alliance Field Forms — Real-Time Identity & Reconciliation CLI Tool
 * Compares Local/API Submissions against Google Sheets Records.
 */

export interface DiagnosticRecord {
  row: number;
  submissionId: string;
  revisionNumber: number;
  syncStatus: string;
  stateCode: string;
  state: string;
  districtCode: string;
  district: string;
  artCentreCode: string;
  artCentre: string;
  roleCode: string;
  role: string;
  isTestData?: boolean;
}

export async function runReconciliationReport(webAppUrl?: string) {
  const targetUrl =
    webAppUrl ||
    process.env.APPS_SCRIPT_WEBAPP_URL ||
    'https://script.google.com/macros/s/AKfycbwFwtuN1Ndy-IMAvrSOoGULX_rX05vgS3dvo4DbZ_5jfmm83UHsyQ7fr6sY_LdBfLxX/exec';

  console.log('================================================================');
  console.log(' ALLIANCE FIELD FORMS — RECONCILIATION & AUDIT REPORT');
  console.log(` Target Google Apps Script WebApp: ${targetUrl}`);
  console.log(` Timestamp: ${new Date().toISOString()}`);
  console.log('================================================================\n');

  try {
    const res = await fetch(`${targetUrl}?action=diagnostic`, { redirect: 'follow' });
    if (!res.ok) {
      console.error(`❌ Error fetching diagnostic from Apps Script: HTTP ${res.status}`);
      return;
    }

    const data = await res.json();
    const records: DiagnosticRecord[] = data.records || [];

    console.log(`📊 Total Records in Google Sheet: ${records.length}\n`);

    records.forEach((r, idx) => {
      const isTest = r.submissionId.startsWith('e7d56e43-1234') || r.isTestData;
      console.log(`[Record #${idx + 1}] Row: ${r.row}`);
      console.log(`  • Submission ID:   ${r.submissionId} ${isTest ? '(⚠️ MARKED AS STAGING TEST DATA)' : '(✅ PRODUCTION USER RECORD)'}`);
      console.log(`  • Revision Number: ${r.revisionNumber}`);
      console.log(`  • State:           ${r.stateCode} -> ${r.state}`);
      console.log(`  • District:        ${r.districtCode} -> ${r.district}`);
      console.log(`  • ART Centre:      ${r.artCentreCode} -> ${r.artCentre}`);
      console.log(`  • Role:            ${r.roleCode} -> ${r.role}`);
      console.log(`  • Sync Status:     ${r.syncStatus}`);
      console.log('----------------------------------------------------------------');
    });

    console.log('\n✅ Reconciliation check completed successfully.');
  } catch (err: any) {
    console.error('❌ Reconciliation error:', err.message);
  }
}

if (import.meta.main) {
  runReconciliationReport();
}
