import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function GET(
  _req: Request,
  { params }: { params: { caseId: string } }
) {
  try {
    const { caseId } = params;
    const result = await ServerDatabase.getCase(caseId);

    if (!result) {
      return NextResponse.json(
        {
          statusCode: 404,
          error: 'Not Found',
          code: 'CASE_NOT_FOUND',
          message: `Case ${caseId} not found in database.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      case: result.case,
      phase1: result.phase1,
      phase2: result.phase2,
      revisions: result.revisions,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to retrieve case from database',
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { caseId: string } }
) {
  try {
    const { caseId } = params;
    const body = await req.json();
    const headers = req.headers;
    const userId = headers.get('x-user-id') || 'coord-field-officer';
    const userRole = headers.get('x-user-role') || 'coordinator';
    const displayName = headers.get('x-user-name') || 'Field Officer';

    // If this is a Phase 1 survey amendment from a coordinator
    if (body.inmate_name || body.inmateName || body.mode === 'phase1') {
      const result = await ServerDatabase.updateCasePhase1(caseId, body, {
        id: userId,
        displayName,
        role: userRole,
      });

      if (!result.success) {
        return NextResponse.json(
          {
            statusCode: 404,
            error: 'Not Found',
            code: 'CASE_NOT_FOUND',
            message: `Case ${caseId} not found in database.`,
          },
          { status: 404 }
        );
      }

      return NextResponse.json({
        caseId,
        recordVersion: result.recordVersion,
        caseRecord: result.caseRecord,
        message: 'Survey record amended successfully and saved to PostgreSQL with audit revision.',
      });
    }

    // Otherwise, Phase 2 clinical follow-up update
    const result = await ServerDatabase.updateFollowUp(caseId, body, {
      id: userId,
      displayName: displayName || 'SPM / M&E Officer',
      role: userRole,
    });

    if (!result.success) {
      if (result.conflict) {
        return NextResponse.json(
          {
            statusCode: 409,
            error: 'Conflict',
            code: 'RECORD_VERSION_CONFLICT',
            message: `Version conflict: Expected v${body.recordVersion}, server is v${result.currentVersion}`,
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
          message: `Case ${caseId} not found in database.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      caseId,
      recordVersion: result.currentVersion,
      followup: result.followup,
      message: 'Follow-up clinical update recorded successfully in PostgreSQL database with audit history.',
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to update case in database',
      },
      { status: 500 }
    );
  }
}
