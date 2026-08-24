import crypto from 'crypto';

export interface StoredCase {
  caseId: string;
  screeningSessionId?: string;
  closedSettingId?: string;
  stateCode: string;
  districtCode: string;
  serialNumber: number;
  uniqueId: string;

  // Inmate Demographics & Address
  inmateName: string;
  inmateType: string;
  inmateTypeOther?: string;
  fatherHusbandName: string;
  dateOfBirth?: string;
  age: number;
  sex: 'male' | 'female' | 'tg';
  contactNumber?: string;
  contactSkipReason?: string;

  addressBlockHouse?: string;
  addressStreet?: string;
  addressCity: string;
  addressCountry: string;
  addressState?: string;
  addressDistrict?: string;
  addressDistrictOther?: string;
  addressStateForeign?: string;
  addressDistrictForeign?: string;
  addressPinCode?: string;

  // Clinical Screening
  consentObtained: 'yes' | 'no';
  staffName: string;
  screeningDate: string;
  xrayResult: 'Suspected_TB_CASE' | 'NORMAL';
  symptoms10s: string[];
  tbPastHistory: 'yes' | 'no';

  // HIV
  hivStatus: 'positive' | 'negative' | 'unknown';
  artStatusAtReferral?: string;
  artNumber?: string;

  // Status
  followupRequired: boolean;
  lifecycleStatus: string;
  currentPhase: 'phase1' | 'phase2' | 'closed';
  recordVersion: number;

  // Audit
  createdBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
  remarks?: string;

  xrayMetadata?: {
    deviceModel?: string;
    imageQuality?: string;
    attachmentRef?: string;
    aiStatus?: string;
  };
}

export interface StoredFollowUp {
  caseId: string;
  referralDate?: string;
  referredFacility?: string;
  otherFacilityName?: string;
  sputumSampleId?: string;
  sputumCollectionDate?: string;
  testType?: string;
  testResult?: string;
  testResultDate?: string;
  tbDiagnosed?: 'yes' | 'no' | 'unknown';
  tbDiagnosisDate?: string;
  tbType?: string;
  attStartDate?: string;
  treatmentRegimen?: string;
  attCompletionDate?: string;
  nikshayAbhaId?: string;
  nikshayRegistrationDate?: string;
  outcomeStatus?: string;
  outcomeDate?: string;
  outcomeDetails?: string;
  recordVersion: number;
  updatedBy: string;
  updatedAt: string;
}

export interface StoredRevision {
  id: string;
  caseId: string;
  revisionNumber: number;
  actorId: string;
  actorName?: string;
  source: 'web_pwa' | 'sheet_import' | 'system';
  editReason: string;
  changedFields: Record<string, any>;
  createdAt: string;
}

export function normalizeStateCode(state?: string | null): string {
  if (!state) return '';
  const s = state.toLowerCase().trim().replace(/[\s-]+/g, '_');
  if (s === 'gj' || s === 'guj' || s === 'gujarat') return 'gujarat';
  if (s === 'mh' || s === 'mah' || s === 'maharashtra' || s === 'mumbai') return 'maharashtra';
  if (s === 'mp' || s === 'madhya_pradesh' || s === 'madhyapradesh') return 'madhya_pradesh';
  if (s === 'uk' || s === 'uttarakhand' || s === 'uttaranchal') return 'uttarakhand';
  if (s === 'mz' || s === 'mizoram') return 'mizoram';
  if (s === 'mn' || s === 'manipur') return 'manipur';
  return s;
}

export function formatStateDisplayName(stateCode: string): string {
  const norm = normalizeStateCode(stateCode);
  switch (norm) {
    case 'gujarat':
      return 'Gujarat';
    case 'maharashtra':
      return 'Maharashtra';
    case 'madhya_pradesh':
      return 'Madhya Pradesh';
    case 'uttarakhand':
      return 'Uttarakhand';
    case 'mizoram':
      return 'Mizoram';
    case 'manipur':
      return 'Manipur';
    default:
      return stateCode.charAt(0).toUpperCase() + stateCode.slice(1);
  }
}

// Global in-memory storage preserved across Next.js dev hot-reloads
const globalStore = globalThis as unknown as {
  __aff_cases?: Map<string, StoredCase>;
  __aff_followups?: Map<string, StoredFollowUp>;
  __aff_revisions?: Map<string, StoredRevision[]>;
  __aff_idempotency?: Map<string, { status: number; body: any; hash: string }>;
};

if (!globalStore.__aff_cases) {
  globalStore.__aff_cases = new Map<string, StoredCase>();
  globalStore.__aff_followups = new Map<string, StoredFollowUp>();
  globalStore.__aff_revisions = new Map<string, StoredRevision[]>();
  globalStore.__aff_idempotency = new Map<string, { status: number; body: any; hash: string }>();

  // Seed canonical Non-Production Test Records (including Gujarat test case)
  seedInitialData();
}

function seedInitialData() {
  const cases = globalStore.__aff_cases!;
  const followups = globalStore.__aff_followups!;
  const revisions = globalStore.__aff_revisions!;

  // 1. Seed Gujarat Test Case (Symptomatic, Sputum Pending)
  const gujaratCaseId = '11111111-2222-3333-4444-555555555555';
  const gujaratCase: StoredCase = {
    caseId: gujaratCaseId,
    stateCode: 'gujarat',
    districtCode: 'ahmedabad',
    serialNumber: 101,
    uniqueId: 'GJ-AHM-CJ-2026-0001',
    inmateName: 'Ramesh Patel (Test Inmate - Gujarat)',
    inmateType: 'under_trial',
    fatherHusbandName: 'Ishwarbhai Patel',
    dateOfBirth: '1992-04-15',
    age: 34,
    sex: 'male',
    contactNumber: '9876543210',
    addressCity: 'Ahmedabad',
    addressCountry: 'india',
    addressState: 'gujarat',
    addressDistrict: 'ahmedabad',
    addressPinCode: '380001',
    consentObtained: 'yes',
    staffName: 'Gujarat Field Coordinator',
    screeningDate: '2026-08-24',
    xrayResult: 'Suspected_TB_CASE',
    symptoms10s: ['Cough_gt_2weeks', 'Fever', 'Weight_loss'],
    tbPastHistory: 'no',
    hivStatus: 'negative',
    followupRequired: true,
    lifecycleStatus: 'followup_required',
    currentPhase: 'phase2',
    recordVersion: 1,
    createdBy: 'coord-gujarat-01',
    updatedBy: 'coord-gujarat-01',
    createdAt: '2026-08-24T06:30:00.000Z',
    updatedAt: '2026-08-24T06:30:00.000Z',
    remarks: 'Identified during mass screening at Sabarmati Central Jail',
  };
  cases.set(gujaratCaseId, gujaratCase);
  followups.set(gujaratCaseId, {
    caseId: gujaratCaseId,
    referralDate: '2026-08-24',
    referredFacility: 'cbnaat',
    recordVersion: 1,
    updatedBy: 'coord-gujarat-01',
    updatedAt: '2026-08-24T06:30:00.000Z',
  });
  revisions.set(gujaratCaseId, [
    {
      id: crypto.randomUUID(),
      caseId: gujaratCaseId,
      revisionNumber: 1,
      actorId: 'coord-gujarat-01',
      actorName: 'Gujarat Field Coordinator',
      source: 'web_pwa',
      editReason: 'Initial Screening Registration (Gujarat Test Case)',
      changedFields: { ...gujaratCase },
      createdAt: '2026-08-24T06:30:00.000Z',
    },
  ]);

  // 2. Seed Gujarat Case 2 (Diagnosis Pending - Sputum Collected)
  const gujaratCaseId2 = '22222222-3333-4444-5555-666666666666';
  const gujaratCase2: StoredCase = {
    caseId: gujaratCaseId2,
    stateCode: 'gujarat',
    districtCode: 'surat',
    serialNumber: 102,
    uniqueId: 'GJ-SUR-CJ-2026-0002',
    inmateName: 'Pravin Solanki (Test Case - Surat)',
    inmateType: 'convict',
    fatherHusbandName: 'Kishore Solanki',
    age: 42,
    sex: 'male',
    addressCity: 'Surat',
    addressCountry: 'india',
    addressState: 'gujarat',
    addressDistrict: 'surat',
    consentObtained: 'yes',
    staffName: 'Surat Health Officer',
    screeningDate: '2026-08-23',
    xrayResult: 'Suspected_TB_CASE',
    symptoms10s: ['Cough_gt_2weeks', 'Night_sweats'],
    tbPastHistory: 'yes',
    hivStatus: 'negative',
    followupRequired: true,
    lifecycleStatus: 'sputum_collected',
    currentPhase: 'phase2',
    recordVersion: 2,
    createdBy: 'coord-gujarat-02',
    updatedBy: 'spm-officer-1',
    createdAt: '2026-08-23T09:00:00.000Z',
    updatedAt: '2026-08-24T05:15:00.000Z',
  };
  cases.set(gujaratCaseId2, gujaratCase2);
  followups.set(gujaratCaseId2, {
    caseId: gujaratCaseId2,
    referralDate: '2026-08-23',
    referredFacility: 'cbnaat',
    sputumSampleId: 'SP-GJ-2026-0091',
    sputumCollectionDate: '2026-08-24',
    testType: 'CBNAAT',
    tbDiagnosed: 'unknown',
    recordVersion: 2,
    updatedBy: 'spm-officer-1',
    updatedAt: '2026-08-24T05:15:00.000Z',
  });
  revisions.set(gujaratCaseId2, [
    {
      id: crypto.randomUUID(),
      caseId: gujaratCaseId2,
      revisionNumber: 1,
      actorId: 'coord-gujarat-02',
      actorName: 'Surat Health Officer',
      source: 'web_pwa',
      editReason: 'Initial Screening Registration',
      changedFields: { ...gujaratCase2 },
      createdAt: '2026-08-23T09:00:00.000Z',
    },
    {
      id: crypto.randomUUID(),
      caseId: gujaratCaseId2,
      revisionNumber: 2,
      actorId: 'spm-officer-1',
      actorName: 'SPM Gujarat',
      source: 'web_pwa',
      editReason: 'Sputum sample collected and sent to CBNAAT lab',
      changedFields: { sputumSampleId: 'SP-GJ-2026-0091', sputumCollectionDate: '2026-08-24' },
      createdAt: '2026-08-24T05:15:00.000Z',
    },
  ]);

  // 3. Seed Maharashtra Case (Treatment Pending - TB Positive Confirmed)
  const mhCaseId = '33333333-4444-5555-6666-777777777777';
  const mhCase: StoredCase = {
    caseId: mhCaseId,
    stateCode: 'maharashtra',
    districtCode: 'pune',
    serialNumber: 201,
    uniqueId: 'MH-PUN-CJ-2026-0001',
    inmateName: 'Sunita Sharma (Test Inmate - Maharashtra)',
    inmateType: 'under_trial',
    fatherHusbandName: 'Vikram Sharma',
    age: 29,
    sex: 'female',
    addressCity: 'Pune',
    addressCountry: 'india',
    addressState: 'maharashtra',
    addressDistrict: 'pune',
    consentObtained: 'yes',
    staffName: 'Pune Field Team',
    screeningDate: '2026-08-22',
    xrayResult: 'Suspected_TB_CASE',
    symptoms10s: ['Cough_gt_2weeks', 'Fever', 'Hemoptysis'],
    tbPastHistory: 'no',
    hivStatus: 'negative',
    followupRequired: true,
    lifecycleStatus: 'diagnosed_positive',
    currentPhase: 'phase2',
    recordVersion: 2,
    createdBy: 'coord-pune-01',
    updatedBy: 'spm-pune-01',
    createdAt: '2026-08-22T10:00:00.000Z',
    updatedAt: '2026-08-24T04:00:00.000Z',
  };
  cases.set(mhCaseId, mhCase);
  followups.set(mhCaseId, {
    caseId: mhCaseId,
    referralDate: '2026-08-22',
    referredFacility: 'cbnaat',
    sputumSampleId: 'SP-MH-2026-0144',
    sputumCollectionDate: '2026-08-23',
    testType: 'CBNAAT',
    testResult: 'MTB Detected, Rif Resistance Not Detected',
    testResultDate: '2026-08-23',
    tbDiagnosed: 'yes',
    tbDiagnosisDate: '2026-08-23',
    tbType: 'Pulmonary_tuberculosis_(PTB)',
    treatmentRegimen: '4FDC',
    recordVersion: 2,
    updatedBy: 'spm-pune-01',
    updatedAt: '2026-08-24T04:00:00.000Z',
  });
}

export class ServerDatabase {
  static getCasesMap(): Map<string, StoredCase> {
    return globalStore.__aff_cases!;
  }

  static getFollowupsMap(): Map<string, StoredFollowUp> {
    return globalStore.__aff_followups!;
  }

  static getRevisionsMap(): Map<string, StoredRevision[]> {
    return globalStore.__aff_revisions!;
  }

  static createCase(
    payload: any,
    metadata?: {
      caseId?: string;
      idempotencyKey?: string;
      userId?: string;
      displayName?: string;
      clientSubmittedAt?: string;
    }
  ): StoredCase {
    const cases = this.getCasesMap();
    const followups = this.getFollowupsMap();
    const revisions = this.getRevisionsMap();

    const caseId = metadata?.caseId || payload.caseId || crypto.randomUUID();
    const stateCode = normalizeStateCode(payload.screening_state || payload.stateCode || 'gujarat');
    const districtCode = (payload.screening_district || payload.districtCode || 'district').toLowerCase();
    const syms = Array.isArray(payload.symptoms_10s) ? payload.symptoms_10s : [];
    const isSymptomatic = syms.length > 0 && !syms.includes('No_Symptomps');
    const followupReq = payload.xray_result === 'Suspected_TB_CASE' || isSymptomatic || payload.tb_past_history === 'yes';

    const storedCase: StoredCase = {
      caseId,
      stateCode,
      districtCode,
      serialNumber: Number(payload.Serial_Number || payload.serialNumber || 1),
      uniqueId: payload.unique_id || payload.uniqueId || `CASE-${Date.now().toString(36).toUpperCase()}`,
      inmateName: payload.inmate_name || payload.inmateName || 'Unnamed Inmate',
      inmateType: payload.inmate_type || payload.inmateType || 'under_trial',
      inmateTypeOther: payload.inmate_type_other || payload.inmateTypeOther,
      fatherHusbandName: payload.father_husband_name || payload.fatherHusbandName || '',
      dateOfBirth: payload.date_of_birth || payload.dateOfBirth,
      age: Number(payload.age || 30),
      sex: (payload.sex || 'male') as any,
      contactNumber: payload.contact_number || payload.contactNumber,
      contactSkipReason: payload.contact_skip_reason || payload.contactSkipReason,
      addressBlockHouse: payload.address_block_house || payload.addressBlockHouse,
      addressStreet: payload.address_street || payload.addressStreet,
      addressCity: payload.address_city || payload.addressCity || 'City',
      addressCountry: payload.address_country || payload.addressCountry || 'india',
      addressState: normalizeStateCode(payload.address_state || payload.addressState || stateCode),
      addressDistrict: payload.address_district || payload.addressDistrict,
      addressPinCode: payload.address_pin_code || payload.addressPinCode,
      consentObtained: (payload.consent_obtained || 'yes') as any,
      staffName: payload.staff_name || payload.staffName || 'Field Staff',
      screeningDate: payload.screening_date || payload.screeningDate || new Date().toISOString().split('T')[0],
      xrayResult: (payload.xray_result || 'NORMAL') as any,
      symptoms10s: syms,
      tbPastHistory: (payload.tb_past_history || 'no') as any,
      hivStatus: (payload.hiv_status || 'negative') as any,
      artStatusAtReferral: payload.art_status_at_referral || payload.artStatusAtReferral,
      artNumber: payload.art_number || payload.artNumber,
      remarks: payload.remarks,
      followupRequired: followupReq,
      lifecycleStatus: followupReq ? 'followup_required' : 'screening_submitted',
      currentPhase: followupReq ? 'phase2' : 'phase1',
      recordVersion: 1,
      createdBy: metadata?.userId || 'field-coordinator',
      updatedBy: metadata?.userId || 'field-coordinator',
      createdAt: metadata?.clientSubmittedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    cases.set(caseId, storedCase);

    // Initial follow-up stub
    if (followupReq) {
      followups.set(caseId, {
        caseId,
        referralDate: storedCase.screeningDate,
        recordVersion: 1,
        updatedBy: storedCase.createdBy,
        updatedAt: storedCase.createdAt,
      });
    }

    // Initial revision
    revisions.set(caseId, [
      {
        id: crypto.randomUUID(),
        caseId,
        revisionNumber: 1,
        actorId: metadata?.userId || 'field-coordinator',
        actorName: metadata?.displayName || storedCase.staffName,
        source: 'web_pwa',
        editReason: 'Initial Phase 1 screening submission',
        changedFields: { ...storedCase },
        createdAt: storedCase.createdAt,
      },
    ]);

    return storedCase;
  }

  static getCase(caseId: string): StoredCase | undefined {
    return this.getCasesMap().get(caseId);
  }

  static getFollowUp(caseId: string): StoredFollowUp | undefined {
    return this.getFollowupsMap().get(caseId);
  }

  static getRevisions(caseId: string): StoredRevision[] {
    return this.getRevisionsMap().get(caseId) || [];
  }

  static listCases(filter?: {
    stateCode?: string;
    districtCode?: string;
    phase?: string;
    followupRequired?: boolean;
    search?: string;
    queueType?: string;
  }): { cases: StoredCase[]; totalCount: number } {
    let list = Array.from(this.getCasesMap().values());

    // Normalize and apply State Filter
    if (filter?.stateCode && filter.stateCode !== 'all') {
      const targetState = normalizeStateCode(filter.stateCode);
      list = list.filter((c) => normalizeStateCode(c.stateCode) === targetState);
    }

    // District Filter
    if (filter?.districtCode && filter.districtCode !== 'all') {
      list = list.filter(
        (c) => c.districtCode.toLowerCase() === filter.districtCode?.toLowerCase()
      );
    }

    // Phase Filter
    if (filter?.phase && filter.phase !== 'all') {
      list = list.filter((c) => c.currentPhase === filter.phase);
    }

    // Follow-up Required Filter
    if (filter?.followupRequired !== undefined) {
      list = list.filter((c) => c.followupRequired === filter.followupRequired);
    }

    // Follow-up Queue Sub-filters
    if (filter?.queueType && filter.queueType !== 'all') {
      const followups = this.getFollowupsMap();
      list = list.filter((c) => {
        if (!c.followupRequired) return false;
        const f = followups.get(c.caseId);
        switch (filter.queueType) {
          case 'sputum_pending':
            return !f?.sputumCollectionDate || !f?.testResult;
          case 'diagnosis_pending':
            return (
              f?.sputumCollectionDate &&
              (!f?.tbDiagnosed || f?.tbDiagnosed === 'unknown')
            );
          case 'treatment_pending':
            return f?.tbDiagnosed === 'yes' && !f?.attStartDate;
          case 'ltfu_review':
            return (
              f?.outcomeStatus === 'ltfu' ||
              f?.outcomeStatus === 'treatment_failed' ||
              f?.outcomeStatus === 'refused'
            );
          default:
            return true;
        }
      });
    }

    // Global Search across caseId, uniqueId, inmateName, state, district, screeningDate
    if (filter?.search && filter.search.trim().length > 0) {
      const q = filter.search.toLowerCase().trim();
      list = list.filter((c) => {
        return (
          c.caseId.toLowerCase().includes(q) ||
          c.uniqueId.toLowerCase().includes(q) ||
          c.inmateName.toLowerCase().includes(q) ||
          c.fatherHusbandName?.toLowerCase().includes(q) ||
          c.stateCode.toLowerCase().includes(q) ||
          c.districtCode.toLowerCase().includes(q) ||
          c.screeningDate.includes(q)
        );
      });
    }

    list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return {
      cases: list,
      totalCount: list.length,
    };
  }

  static updateFollowUp(
    caseId: string,
    payload: any,
    user: { id: string; displayName: string; role: string }
  ): {
    success: boolean;
    conflict: boolean;
    currentVersion?: number;
    caseRecord?: StoredCase;
    followup?: StoredFollowUp;
  } {
    const cases = this.getCasesMap();
    const followups = this.getFollowupsMap();
    const revisions = this.getRevisionsMap();

    const existingCase = cases.get(caseId);
    if (!existingCase) return { success: false, conflict: false };

    const existingFollowUp = followups.get(caseId);
    const expectedVersion = Number(payload.recordVersion || 1);
    const currentVersion = existingFollowUp?.recordVersion || existingCase.recordVersion || 1;

    if (expectedVersion !== currentVersion) {
      return {
        success: false,
        conflict: true,
        currentVersion,
        caseRecord: existingCase,
        followup: existingFollowUp,
      };
    }

    const nextVersion = currentVersion + 1;
    const now = new Date().toISOString();

    const updatedFollowUp: StoredFollowUp = {
      caseId,
      referralDate: payload.referral_date || existingFollowUp?.referralDate,
      referredFacility: payload.referred_facility || existingFollowUp?.referredFacility,
      otherFacilityName: payload.other_facility_name || existingFollowUp?.otherFacilityName,
      sputumSampleId: payload.sputum_sample_id || existingFollowUp?.sputumSampleId,
      sputumCollectionDate: payload.sputum_collection_date || existingFollowUp?.sputumCollectionDate,
      testType: payload.test_type || existingFollowUp?.testType,
      testResult: payload.test_result || existingFollowUp?.testResult,
      testResultDate: payload.test_result_date || existingFollowUp?.testResultDate,
      tbDiagnosed: payload.tb_diagnosed || existingFollowUp?.tbDiagnosed,
      tbDiagnosisDate: payload.tb_diagnosis_date || existingFollowUp?.tbDiagnosisDate,
      tbType: payload.tb_type || existingFollowUp?.tbType,
      attStartDate: payload.att_start_date || existingFollowUp?.attStartDate,
      treatmentRegimen: payload.treatment_regimen || existingFollowUp?.treatmentRegimen,
      attCompletionDate: payload.att_completion_date || existingFollowUp?.attCompletionDate,
      nikshayAbhaId: payload.nikshay_abha_id || existingFollowUp?.nikshayAbhaId,
      nikshayRegistrationDate: payload.nikshay_registration_date || existingFollowUp?.nikshayRegistrationDate,
      outcomeStatus: payload.outcome_status || existingFollowUp?.outcomeStatus,
      outcomeDate: payload.outcome_date || existingFollowUp?.outcomeDate,
      outcomeDetails: payload.outcome_details || existingFollowUp?.outcomeDetails,
      recordVersion: nextVersion,
      updatedBy: user.id,
      updatedAt: now,
    };

    followups.set(caseId, updatedFollowUp);

    // Update case header
    existingCase.recordVersion = nextVersion;
    existingCase.updatedAt = now;
    existingCase.updatedBy = user.id;
    if (updatedFollowUp.outcomeStatus) {
      existingCase.lifecycleStatus = `outcome_${updatedFollowUp.outcomeStatus}`;
      existingCase.currentPhase = 'closed';
    } else if (updatedFollowUp.attStartDate) {
      existingCase.lifecycleStatus = 'treatment_active';
    } else if (updatedFollowUp.tbDiagnosed === 'yes') {
      existingCase.lifecycleStatus = 'diagnosed_positive';
    } else if (updatedFollowUp.sputumCollectionDate) {
      existingCase.lifecycleStatus = 'sputum_collected';
    }

    // Append revision
    const revs = revisions.get(caseId) || [];
    revs.push({
      id: crypto.randomUUID(),
      caseId,
      revisionNumber: nextVersion,
      actorId: user.id,
      actorName: user.displayName,
      source: 'web_pwa',
      editReason: payload.editReason || 'Follow-up clinical update',
      changedFields: payload,
      createdAt: now,
    });
    revisions.set(caseId, revs);

    return {
      success: true,
      conflict: false,
      currentVersion: nextVersion,
      caseRecord: existingCase,
      followup: updatedFollowUp,
    };
  }

  static getMetrics(stateCode?: string) {
    const allCases = Array.from(this.getCasesMap().values());
    const filtered = stateCode && stateCode !== 'all'
      ? allCases.filter((c) => normalizeStateCode(c.stateCode) === normalizeStateCode(stateCode))
      : allCases;

    const totalCases = filtered.length;
    const followupRequired = filtered.filter((c) => c.followupRequired).length;
    const phase2Active = filtered.filter((c) => c.currentPhase === 'phase2').length;
    const casesClosed = filtered.filter((c) => c.currentPhase === 'closed').length;
    const phase1Only = filtered.filter((c) => c.currentPhase === 'phase1').length;

    return {
      totalCases,
      followupRequired,
      phase2Active,
      casesClosed,
      phase1Only,
    };
  }
}
