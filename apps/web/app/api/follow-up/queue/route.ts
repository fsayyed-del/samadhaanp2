import { NextResponse } from 'next/server';
import { ServerDatabase, normalizeStateCode } from '../../../../lib/server/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rawState = searchParams.get('state');
    const queueType = searchParams.get('queueType') || 'all';

    const normalizedState = normalizeStateCode(rawState);

    const result = ServerDatabase.listCases({
      stateCode: normalizedState && normalizedState !== 'all' ? normalizedState : undefined,
      followupRequired: true,
      queueType: queueType,
    });

    const followupsMap = ServerDatabase.getFollowupsMap();

    const items = result.cases.map((c) => {
      const f = followupsMap.get(c.caseId);
      return {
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
        recordVersion: f?.recordVersion || c.recordVersion,
        referralDate: f?.referralDate,
        referredFacility: f?.referredFacility,
        sputumSampleId: f?.sputumSampleId,
        sputumCollectionDate: f?.sputumCollectionDate,
        testType: f?.testType,
        testResult: f?.testResult,
        testResultDate: f?.testResultDate,
        tbDiagnosed: f?.tbDiagnosed,
        tbDiagnosisDate: f?.tbDiagnosisDate,
        tbType: f?.tbType,
        attStartDate: f?.attStartDate,
        treatmentRegimen: f?.treatmentRegimen,
        outcomeStatus: f?.outcomeStatus,
        outcomeDate: f?.outcomeDate,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      };
    });

    return NextResponse.json({
      queueType,
      state: normalizedState,
      totalItems: items.length,
      items,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to fetch follow-up queue',
      },
      { status: 500 }
    );
  }
}
