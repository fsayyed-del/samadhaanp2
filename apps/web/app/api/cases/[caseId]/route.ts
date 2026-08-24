import { NextResponse } from 'next/server';

export async function GET(
  _req: Request,
  { params }: { params: { caseId: string } }
) {
  return NextResponse.json({
    case: {
      caseId: params.caseId,
      recordVersion: 1,
      lifecycleStatus: 'screening_completed',
    },
    phase2: {},
    revisions: [],
  });
}
