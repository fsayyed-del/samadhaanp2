import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function PATCH(
  req: Request,
  { params }: { params: { caseId: string } }
) {
  try {
    const { caseId } = params;
    const body = await req.json();
    const headers = req.headers;
    const userId = headers.get('x-user-id') || 'spm-officer-1';
    const userRole = headers.get('x-user-role') || 'spm_me';

    const result = ServerDatabase.updateFollowUp(caseId, body, {
      id: userId,
      displayName: 'SPM / M&E Officer',
      role: userRole,
    });

    if (!result.success) {
      if (result.conflict) {
        return NextResponse.json(
          {
            statusCode: 409,
            error: 'Conflict',
            code: 'RECORD_VERSION_CONFLICT',
            message: `Optimistic Lock Conflict: Expected v${body.recordVersion}, server is v${result.currentVersion}`,
            currentRecordVersion: result.currentVersion,
          },
          { status: 409 }
        );
      }
      return NextResponse.json(
        {
          statusCode: 404,
          error: 'Not Found',
          code: 'CASE_NOT_FOUND',
          message: `Case ${caseId} not found.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      caseId,
      recordVersion: result.currentVersion,
      lifecycleStatus: result.caseRecord?.lifecycleStatus,
      currentPhase: result.caseRecord?.currentPhase,
      followup: result.followup,
      message: 'Follow-up clinical update recorded successfully with audit history.',
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to update follow-up record',
      },
      { status: 500 }
    );
  }
}
