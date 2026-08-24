import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function GET(
  _req: Request,
  { params }: { params: { caseId: string } }
) {
  try {
    const { caseId } = params;
    const caseRecord = ServerDatabase.getCase(caseId);

    if (!caseRecord) {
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

    const followUp = ServerDatabase.getFollowUp(caseId);
    const revisions = ServerDatabase.getRevisions(caseId);

    return NextResponse.json({
      case: {
        caseId: caseRecord.caseId,
        uniqueId: caseRecord.uniqueId,
        serialNumber: caseRecord.serialNumber,
        inmateName: caseRecord.inmateName,
        fatherHusbandName: caseRecord.fatherHusbandName,
        age: caseRecord.age,
        sex: caseRecord.sex,
        stateCode: caseRecord.stateCode,
        districtCode: caseRecord.districtCode,
        facilityCode: 'CJ',
        screeningDate: caseRecord.screeningDate,
        xrayResult: caseRecord.xrayResult,
        symptomsCount: caseRecord.symptoms10s.length,
        symptoms10s: caseRecord.symptoms10s,
        hivStatus: caseRecord.hivStatus,
        followupRequired: caseRecord.followupRequired,
        lifecycleStatus: caseRecord.lifecycleStatus,
        currentPhase: caseRecord.currentPhase,
        recordVersion: caseRecord.recordVersion,
        tbDiagnosed: followUp?.tbDiagnosed,
        attStartDate: followUp?.attStartDate,
        outcomeStatus: followUp?.outcomeStatus,
        createdAt: caseRecord.createdAt,
        updatedAt: caseRecord.updatedAt,
      },
      phase1: {
        consent_obtained: caseRecord.consentObtained,
        Serial_Number: caseRecord.serialNumber,
        staff_name: caseRecord.staffName,
        screening_state: caseRecord.stateCode,
        screening_district: caseRecord.districtCode,
        screening_district_other: caseRecord.addressDistrictOther,
        facility_code: 'CJ',
        facility_type: 'prison',
        screening_date: caseRecord.screeningDate,
        unique_id: caseRecord.uniqueId,
        inmate_name: caseRecord.inmateName,
        inmate_type: caseRecord.inmateType,
        inmate_type_other: caseRecord.inmateTypeOther,
        father_husband_name: caseRecord.fatherHusbandName,
        date_of_birth: caseRecord.dateOfBirth,
        age: caseRecord.age,
        sex: caseRecord.sex,
        contact_number: caseRecord.contactNumber,
        contact_skip_reason: caseRecord.contactSkipReason,
        address_block_house: caseRecord.addressBlockHouse,
        address_street: caseRecord.addressStreet,
        address_city: caseRecord.addressCity,
        address_country: caseRecord.addressCountry,
        address_state: caseRecord.addressState,
        address_district: caseRecord.addressDistrict,
        address_district_other: caseRecord.addressDistrictOther,
        address_state_foreign: caseRecord.addressStateForeign,
        address_district_foreign: caseRecord.addressDistrictForeign,
        address_pin_code: caseRecord.addressPinCode,
        xray_result: caseRecord.xrayResult,
        symptoms_10s: caseRecord.symptoms10s,
        tb_past_history: caseRecord.tbPastHistory,
        hiv_status: caseRecord.hivStatus,
        art_status_at_referral: caseRecord.artStatusAtReferral,
        art_number: caseRecord.artNumber,
        remarks: caseRecord.remarks,
        xray_metadata: caseRecord.xrayMetadata,
      },
      phase2: followUp || null,
      revisions: revisions.map((r) => ({
        revisionNumber: r.revisionNumber,
        source: r.source,
        actorName: r.actorName,
        editReason: r.editReason,
        changedFields: r.changedFields,
        createdAt: r.createdAt,
      })),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to retrieve case',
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
        message: error?.message || 'Failed to update follow-up',
      },
      { status: 500 }
    );
  }
}
