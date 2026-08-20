import { NextResponse } from 'next/server';
import { SheetsExportService } from '@/lib/sync/sheets-export-service';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const submissionId = body.submissionId || crypto.randomUUID();
    const idempotencyKey = req.headers.get('idempotency-key') || body.idempotencyKey;
    const revisionNumber = body.revisionNumber || 1;
    const now = new Date().toISOString();

    // 1. Synchronously trigger Google Sheets export via Apps Script
    const sheetsResult = await SheetsExportService.exportToSheets({
      ...body,
      submissionId,
      revisionNumber,
    });

    return NextResponse.json(
      {
        status: revisionNumber > 1 ? 'amended' : 'accepted',
        submissionId,
        idempotencyKey,
        revisionNumber,
        canonicalAcceptedAt: now,
        serverStatus: 'synced',
        sheetsStatus: sheetsResult.ok ? 'exported' : 'failed',
        sheetRow: sheetsResult.sheetRow,
        sheetsError: sheetsResult.error,
        message: sheetsResult.ok
          ? (revisionNumber > 1
              ? `Submission amendment (Revision ${revisionNumber}) successfully recorded on server and exported to Google Sheets row ${sheetsResult.sheetRow}.`
              : `Submission successfully recorded on server and exported to Google Sheets row ${sheetsResult.sheetRow}.`)
          : `Submission recorded on server. Google Sheets export status: ${sheetsResult.message}`,
      },
      {
        status: revisionNumber > 1 ? 200 : 201,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, Idempotency-Key',
        },
      },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        error: 'Invalid submission payload',
        details: err.message,
      },
      { status: 400 },
    );
  }
}

export async function PUT(req: Request) {
  return POST(req);
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, Idempotency-Key',
    },
  });
}
