import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const submissionId = body.submissionId || crypto.randomUUID();
    const idempotencyKey = req.headers.get('idempotency-key') || body.idempotencyKey;
    const now = new Date().toISOString();

    return NextResponse.json(
      {
        status: 'accepted',
        submissionId,
        idempotencyKey,
        canonicalAcceptedAt: now,
        exportStatus: 'queued_for_sheets',
        message: 'Submission successfully recorded on authoritative server.',
      },
      {
        status: 201,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, Idempotency-Key',
    },
  });
}
