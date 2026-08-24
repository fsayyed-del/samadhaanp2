import { NextResponse } from 'next/server';
import { ServerSheetsExporter } from './server-sheets-exporter';
import { ServerDatabase } from '../../../lib/server/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const submissionId = body.submissionId || crypto.randomUUID();
    const idempotencyKey = req.headers.get('idempotency-key') || body.idempotencyKey || `v1-${Date.now()}`;
    const revisionNumber = body.revisionNumber || 1;
    const now = new Date().toISOString();

    // 1. Persist to Server Database
    const answers = body.answers || body.payload || body;
    ServerDatabase.createCase(answers, {
      caseId: submissionId,
      idempotencyKey,
      userId: body.userId || 'survey-coordinator',
      displayName: answers.staff_name || 'Coordinator Staff',
      clientSubmittedAt: body.clientSubmittedAt || now,
    });

    // 2. Serverless export to Google Sheets via backend bridge
    const sheetsResult = await ServerSheetsExporter.exportToSheets({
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
        serverStatus: 'accepted',
        sheetsStatus: sheetsResult.ok ? 'exported' : 'pending',
        sheetRow: sheetsResult.sheetRow,
        sheetsError: sheetsResult.error,
        message: sheetsResult.ok
          ? (revisionNumber > 1
              ? `Submission amendment (Revision ${revisionNumber}) accepted on canonical server and exported to Google Sheets row ${sheetsResult.sheetRow}.`
              : `Submission accepted on canonical server and exported to Google Sheets row ${sheetsResult.sheetRow}.`)
          : `Submission accepted on canonical server. Google Sheets export pending: ${sheetsResult.message}`,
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
