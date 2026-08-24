import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../lib/server/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const headers = req.headers;
    const userId = headers.get('x-user-id') || 'coord-field-officer';

    const caseReq = body.payload ? body : { payload: body, idempotencyKey: body.idempotencyKey || `case-${Date.now()}` };
    const payload = caseReq.payload || {};

    const { caseRecord, isNew } = await ServerDatabase.createCase(payload, {
      caseId: caseReq.caseId || payload.caseId,
      idempotencyKey: caseReq.idempotencyKey,
      userId,
      displayName: payload.staff_name || 'Field Coordinator',
      clientSubmittedAt: caseReq.clientSubmittedAt || new Date().toISOString(),
    });

    return NextResponse.json(
      {
        caseId: caseRecord.caseId,
        uniqueId: caseRecord.uniqueId,
        recordVersion: caseRecord.recordVersion,
        lifecycleStatus: caseRecord.lifecycleStatus,
        currentPhase: caseRecord.currentPhase,
        followupRequired: caseRecord.followupRequired,
        createdAt: caseRecord.createdAt,
        isNew,
        message: 'Screening case recorded securely and persisted in PostgreSQL database.',
      },
      { status: isNew ? 201 : 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 400,
        error: 'Bad Request',
        code: 'VALIDATION_FAILED',
        message: error?.message || 'Invalid screening case payload.',
      },
      { status: 400 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const state = searchParams.get('state');
    const district = searchParams.get('district');
    const phase = searchParams.get('phase');
    const search = searchParams.get('search');
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 50;
    const offset = searchParams.get('offset') ? Number(searchParams.get('offset')) : 0;

    const result = await ServerDatabase.listCases({
      stateCode: state || undefined,
      districtCode: district || undefined,
      phase: phase || undefined,
      search: search || undefined,
      limit,
      offset,
    });

    return NextResponse.json({
      cases: result.cases.map((c) => ({
        caseId: c.caseId,
        uniqueId: c.uniqueId,
        serialNumber: c.serialNumber,
        inmateName: c.inmateName,
        fatherHusbandName: c.fatherHusbandName,
        age: c.age,
        sex: c.sex,
        stateCode: c.stateCode,
        districtCode: c.districtCode,
        screeningDate: c.screeningDate,
        xrayResult: c.xrayResult,
        symptomsCount: c.symptoms10s.length,
        symptoms10s: c.symptoms10s,
        hivStatus: c.hivStatus,
        followupRequired: c.followupRequired,
        lifecycleStatus: c.lifecycleStatus,
        currentPhase: c.currentPhase,
        recordVersion: c.recordVersion,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      })),
      totalCount: result.totalCount,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to list cases from PostgreSQL database',
      },
      { status: 500 }
    );
  }
}
