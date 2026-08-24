import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const headers = req.headers;
    const userId = headers.get('x-user-id') || 'coord-field-officer';

    const search = searchParams.get('search') || undefined;
    const startDate = searchParams.get('startDate') || undefined;
    const endDate = searchParams.get('endDate') || undefined;
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 50;
    const offset = searchParams.get('offset') ? Number(searchParams.get('offset')) : 0;

    const result = await ServerDatabase.listCoordinatorSubmissions({
      userId,
      search,
      startDate,
      endDate,
      limit,
      offset,
    });

    return NextResponse.json({
      userId,
      totalCount: result.totalCount,
      items: result.cases.map((c) => ({
        caseId: c.caseId,
        uniqueId: c.uniqueId,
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
        syncStatus: 'synced',
        createdBy: c.createdBy,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      })),
    });
  } catch (error: any) {
    return NextResponse.json({
      userId: req.headers.get('x-user-id') || 'coord-field-officer',
      totalCount: 0,
      items: [],
      databaseStatus: 'offline',
      message: error?.message || 'Database connection offline',
    });
  }
}
