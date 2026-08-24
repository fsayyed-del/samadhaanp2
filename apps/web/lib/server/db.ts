import crypto from 'crypto';
import { PostgresService } from './postgres-pool';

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

/**
 * Production-grade Persistent PostgreSQL Database Layer for Samadhaan Phase 2
 * Direct SQL transactions with ACID guarantees, optimistic locking, and audit revisions.
 */
export class PersistentDatabase {
  /**
   * Health Check
   */
  static async checkHealth() {
    return PostgresService.checkHealth();
  }

  /**
   * Persist a new screening survey submission in a transaction.
   * Enforces idempotency and unique constraints.
   */
  static async createCase(
    payload: any,
    metadata: {
      caseId?: string;
      idempotencyKey?: string;
      userId?: string;
      displayName?: string;
      clientSubmittedAt?: string;
    }
  ): Promise<{ caseRecord: StoredCase; isNew: boolean }> {
    const rawCaseId = metadata.caseId || crypto.randomUUID();
    const caseId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawCaseId)
      ? rawCaseId
      : crypto.randomUUID();

    const userId = metadata.userId || 'field-coordinator';
    const idempotencyKey = metadata.idempotencyKey || `sub-${caseId}`;
    const now = new Date().toISOString();
    const submittedAt = metadata.clientSubmittedAt || now;

    const stateCode = normalizeStateCode(payload.screening_state || payload.stateCode || 'gujarat');
    const districtCode = (payload.screening_district || payload.districtCode || 'ahmedabad').toLowerCase().trim();
    const serialNumber = Number(payload.Serial_Number || payload.serialNumber || 1);
    const inmateName = payload.inmate_name || payload.inmateName || 'Unknown Inmate';
    const fatherHusbandName = payload.father_husband_name || payload.fatherHusbandName || 'N/A';
    const uniqueId =
      payload.unique_id ||
      payload.uniqueId ||
      `CASE-${stateCode.slice(0, 2).toUpperCase()}-${districtCode.slice(0, 3).toUpperCase()}-${new Date().getFullYear()}-${String(serialNumber).padStart(4, '0')}`;

    const symptoms10s: string[] = Array.isArray(payload.symptoms_10s)
      ? payload.symptoms_10s
      : Array.isArray(payload.symptoms10s)
      ? payload.symptoms10s
      : [];

    const xrayResult = payload.xray_result || payload.xrayResult || 'NORMAL';
    const tbPastHistory = payload.tb_past_history || payload.tbPastHistory || 'no';
    const isSymptomatic = symptoms10s.length > 0 && !symptoms10s.includes('No_Symptomps');
    const followupRequired = xrayResult === 'Suspected_TB_CASE' || isSymptomatic || tbPastHistory === 'yes';

    const lifecycleStatus = followupRequired ? 'followup_required' : 'screening_submitted';
    const currentPhase = followupRequired ? 'phase2' : 'phase1';

    return PostgresService.transaction(async (client) => {
      // 1. Idempotency Check
      const idempRes = await client.query(
        `SELECT case_id, response_body FROM idempotency_keys WHERE user_id = $1 AND idempotency_key = $2`,
        [userId, idempotencyKey]
      );
      if (idempRes.rows.length > 0) {
        const existingCaseRes = await client.query(`SELECT * FROM cases WHERE case_id = $1`, [
          idempRes.rows[0].case_id,
        ]);
        if (existingCaseRes.rows.length > 0) {
          return {
            caseRecord: this.mapRowToCase(existingCaseRes.rows[0]),
            isNew: false,
          };
        }
      }

      // 2. Insert or Upsert Case
      const insertCaseQuery = `
        INSERT INTO cases (
          case_id, state_code, district_code, serial_number, unique_id,
          inmate_name, inmate_type, inmate_type_other, father_husband_name,
          date_of_birth, age, sex, contact_number, contact_skip_reason,
          address_block_house, address_street, address_city, address_country,
          address_state, address_district, address_district_other,
          address_state_foreign, address_district_foreign, address_pin_code,
          consent_obtained, staff_name, screening_date, xray_result,
          symptoms_10s, tb_past_history, hiv_status, art_status_at_referral, art_number,
          followup_required, lifecycle_status, current_phase, record_version,
          created_by, updated_by, created_at, updated_at, remarks, xray_metadata
        ) VALUES (
          $1, $2, $3, $4, $5,
          $6, $7, $8, $9,
          $10, $11, $12, $13, $14,
          $15, $16, $17, $18,
          $19, $20, $21,
          $22, $23, $24,
          $25, $26, $27, $28,
          $29, $30, $31, $32, $33,
          $34, $35, $36, $37,
          $38, $39, $40, $41, $42, $43
        )
        ON CONFLICT (unique_id) DO UPDATE SET
          updated_at = NOW(),
          record_version = cases.record_version + 1
        RETURNING *;
      `;

      const caseValues = [
        caseId,
        stateCode,
        districtCode,
        serialNumber,
        uniqueId,
        inmateName,
        payload.inmate_type || payload.inmateType || 'under_trial',
        payload.inmate_type_other || payload.inmateTypeOther || null,
        fatherHusbandName,
        payload.date_of_birth || payload.dateOfBirth || null,
        Number(payload.age || 30),
        payload.sex || 'male',
        payload.contact_number || payload.contactNumber || null,
        payload.contact_skip_reason || payload.contactSkipReason || null,
        payload.address_block_house || null,
        payload.address_street || null,
        payload.address_city || 'City',
        payload.address_country || 'india',
        stateCode,
        districtCode,
        payload.address_district_other || null,
        null,
        null,
        payload.address_pin_code || null,
        payload.consent_obtained || 'yes',
        payload.staff_name || payload.staffName || 'Field Officer',
        payload.screening_date || payload.screeningDate || now.split('T')[0],
        xrayResult,
        JSON.stringify(symptoms10s),
        tbPastHistory,
        payload.hiv_status || payload.hivStatus || 'unknown',
        payload.art_status_at_referral || null,
        payload.art_number || null,
        followupRequired,
        lifecycleStatus,
        currentPhase,
        1,
        userId,
        userId,
        submittedAt,
        now,
        payload.remarks || null,
        payload.xray_metadata ? JSON.stringify(payload.xray_metadata) : null,
      ];

      const caseRes = await client.query(insertCaseQuery, caseValues);
      const savedCase = this.mapRowToCase(caseRes.rows[0]);

      // 3. Insert Initial Follow-up Record
      await client.query(
        `INSERT INTO follow_ups (
          case_id, referral_date, referred_facility, record_version, updated_by, updated_at
        ) VALUES ($1, $2, $3, 1, $4, $5)
        ON CONFLICT (case_id) DO NOTHING`,
        [
          savedCase.caseId,
          followupRequired ? savedCase.screeningDate : null,
          followupRequired ? 'cbnaat' : null,
          userId,
          now,
        ]
      );

      // 4. Insert Initial Audit Revision
      await client.query(
        `INSERT INTO audit_revisions (
          case_id, revision_number, actor_id, actor_name, source, edit_reason, changed_fields, created_at
        ) VALUES ($1, 1, $2, $3, 'web_pwa', 'Initial Phase 1 screening submission', $4, $5)
        ON CONFLICT (case_id, revision_number) DO NOTHING`,
        [
          savedCase.caseId,
          userId,
          metadata.displayName || 'Coordinator Officer',
          JSON.stringify(payload),
          submittedAt,
        ]
      );

      // 5. Store Idempotency Key
      const reqHash = crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex');
      await client.query(
        `INSERT INTO idempotency_keys (
          user_id, idempotency_key, case_id, request_hash, response_status, response_body, created_at
        ) VALUES ($1, $2, $3, $4, 201, $5, $6)
        ON CONFLICT (user_id, idempotency_key) DO NOTHING`,
        [
          userId,
          idempotencyKey,
          savedCase.caseId,
          reqHash,
          JSON.stringify({ caseId: savedCase.caseId, uniqueId: savedCase.uniqueId }),
          now,
        ]
      );

      return {
        caseRecord: savedCase,
        isNew: true,
      };
    });
  }

  /**
   * Retrieve a single case with complete Phase 1, Phase 2, and Audit History.
   */
  static async getCase(caseIdOrUniqueId: string) {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(caseIdOrUniqueId);
    const caseQuery = isUuid
      ? `SELECT * FROM cases WHERE case_id = $1`
      : `SELECT * FROM cases WHERE unique_id = $1`;

    const caseRes = await PostgresService.query(caseQuery, [caseIdOrUniqueId]);
    if (caseRes.rows.length === 0) return null;

    const c = this.mapRowToCase(caseRes.rows[0]);

    // Follow-up
    const fuRes = await PostgresService.query(`SELECT * FROM follow_ups WHERE case_id = $1`, [c.caseId]);
    const fu = fuRes.rows.length > 0 ? this.mapRowToFollowUp(fuRes.rows[0]) : null;

    // Revisions
    const revRes = await PostgresService.query(
      `SELECT * FROM audit_revisions WHERE case_id = $1 ORDER BY revision_number ASC`,
      [c.caseId]
    );
    const revisions = revRes.rows.map(this.mapRowToRevision);

    return {
      case: c,
      phase1: {
        consent_obtained: c.consentObtained,
        Serial_Number: c.serialNumber,
        staff_name: c.staffName,
        screening_state: c.stateCode,
        screening_district: c.districtCode,
        facility_code: 'CJ',
        facility_type: 'prison',
        screening_date: c.screeningDate,
        unique_id: c.uniqueId,
        inmate_name: c.inmateName,
        inmate_type: c.inmateType,
        inmate_type_other: c.inmateTypeOther,
        father_husband_name: c.fatherHusbandName,
        date_of_birth: c.dateOfBirth,
        age: c.age,
        sex: c.sex,
        contact_number: c.contactNumber,
        address_city: c.addressCity,
        address_country: c.addressCountry,
        address_state: c.addressState,
        address_district: c.addressDistrict,
        xray_result: c.xrayResult,
        symptoms_10s: c.symptoms10s,
        tb_past_history: c.tbPastHistory,
        hiv_status: c.hivStatus,
        remarks: c.remarks,
      },
      phase2: fu,
      revisions,
    };
  }

  /**
   * List cases with full search, state/district filters, and pagination.
   */
  static async listCases(filters: {
    stateCode?: string;
    districtCode?: string;
    phase?: string;
    search?: string;
    limit?: number;
    offset?: number;
  }) {
    const params: any[] = [];
    let query = `SELECT * FROM cases WHERE 1=1`;

    if (filters.stateCode && filters.stateCode !== 'all') {
      params.push(normalizeStateCode(filters.stateCode));
      query += ` AND state_code = $${params.length}`;
    }

    if (filters.districtCode && filters.districtCode !== 'all') {
      params.push(filters.districtCode.toLowerCase().trim());
      query += ` AND district_code = $${params.length}`;
    }

    if (filters.phase && filters.phase !== 'all') {
      params.push(filters.phase);
      query += ` AND current_phase = $${params.length}`;
    }

    if (filters.search && filters.search.trim()) {
      params.push(`%${filters.search.trim()}%`);
      query += ` AND (
        inmate_name ILIKE $${params.length} OR 
        unique_id ILIKE $${params.length} OR 
        state_code ILIKE $${params.length} OR 
        district_code ILIKE $${params.length} OR 
        screening_date::text ILIKE $${params.length}
      )`;
    }

    query += ` ORDER BY created_at DESC`;

    const limit = filters.limit || 50;
    const offset = filters.offset || 0;
    params.push(limit, offset);
    query += ` LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const res = await PostgresService.query(query, params);
    const countRes = await PostgresService.query(`SELECT COUNT(*)::int as total FROM cases`);

    return {
      cases: res.rows.map(this.mapRowToCase),
      totalCount: countRes.rows[0]?.total || 0,
    };
  }

  /**
   * List submissions filtered strictly to the authenticated coordinator.
   */
  static async listCoordinatorSubmissions(options: {
    userId: string;
    search?: string;
    startDate?: string;
    endDate?: string;
    limit?: number;
    offset?: number;
  }) {
    const params: any[] = [options.userId];
    let query = `SELECT * FROM cases WHERE (created_by = $1 OR updated_by = $1)`;

    if (options.search && options.search.trim()) {
      params.push(`%${options.search.trim()}%`);
      query += ` AND (
        inmate_name ILIKE $${params.length} OR 
        unique_id ILIKE $${params.length} OR 
        state_code ILIKE $${params.length} OR 
        district_code ILIKE $${params.length}
      )`;
    }

    if (options.startDate) {
      params.push(options.startDate);
      query += ` AND screening_date >= $${params.length}::date`;
    }

    if (options.endDate) {
      params.push(options.endDate);
      query += ` AND screening_date <= $${params.length}::date`;
    }

    query += ` ORDER BY created_at DESC`;

    const limit = options.limit || 50;
    const offset = options.offset || 0;
    params.push(limit, offset);
    query += ` LIMIT $${params.length - 1} OFFSET $${params.length}`;

    const res = await PostgresService.query(query, params);

    const countParams: any[] = [options.userId];
    let countQuery = `SELECT COUNT(*)::int as total FROM cases WHERE (created_by = $1 OR updated_by = $1)`;
    if (options.search && options.search.trim()) {
      countParams.push(`%${options.search.trim()}%`);
      countQuery += ` AND (
        inmate_name ILIKE $${countParams.length} OR 
        unique_id ILIKE $${countParams.length} OR 
        state_code ILIKE $${countParams.length} OR 
        district_code ILIKE $${countParams.length}
      )`;
    }
    if (options.startDate) {
      countParams.push(options.startDate);
      countQuery += ` AND screening_date >= $${countParams.length}::date`;
    }
    if (options.endDate) {
      countParams.push(options.endDate);
      countQuery += ` AND screening_date <= $${countParams.length}::date`;
    }
    const countRes = await PostgresService.query(countQuery, countParams);

    return {
      cases: res.rows.map(this.mapRowToCase),
      totalCount: countRes.rows[0]?.total || 0,
    };
  }

  /**
   * Update Phase 1 screening survey record and create audit revision.
   */
  static async updateCasePhase1(
    caseId: string,
    payload: any,
    user: { id: string; displayName?: string; role?: string }
  ) {
    return PostgresService.transaction(async (client) => {
      const existingRes = await client.query(`SELECT * FROM cases WHERE case_id = $1`, [caseId]);
      if (existingRes.rows.length === 0) {
        return { success: false, notFound: true };
      }
      const existing = existingRes.rows[0];
      const nextVersion = existing.record_version + 1;
      const now = new Date().toISOString();

      const symptoms10s = Array.isArray(payload.symptoms_10s)
        ? payload.symptoms_10s
        : Array.isArray(payload.symptoms10s)
        ? payload.symptoms10s
        : existing.symptoms_10s;

      const xrayResult = payload.xray_result || payload.xrayResult || existing.xray_result;
      const tbPastHistory = payload.tb_past_history || payload.tbPastHistory || existing.tb_past_history;
      const isSymptomatic = symptoms10s.length > 0 && !symptoms10s.includes('No_Symptomps');
      const followupRequired = xrayResult === 'Suspected_TB_CASE' || isSymptomatic || tbPastHistory === 'yes';
      const lifecycleStatus = followupRequired ? 'followup_required' : 'screening_submitted';
      const currentPhase = followupRequired ? 'phase2' : 'phase1';

      const updateQuery = `
        UPDATE cases SET
          inmate_name = COALESCE($1, inmate_name),
          inmate_type = COALESCE($2, inmate_type),
          father_husband_name = COALESCE($3, father_husband_name),
          age = COALESCE($4, age),
          sex = COALESCE($5, sex),
          contact_number = COALESCE($6, contact_number),
          address_city = COALESCE($7, address_city),
          screening_date = COALESCE($8, screening_date),
          xray_result = $9,
          symptoms_10s = $10,
          tb_past_history = $11,
          hiv_status = COALESCE($12, hiv_status),
          followup_required = $13,
          lifecycle_status = $14,
          current_phase = $15,
          remarks = COALESCE($16, remarks),
          record_version = $17,
          updated_by = $18,
          updated_at = $19
        WHERE case_id = $20
        RETURNING *;
      `;

      const updateValues = [
        payload.inmate_name || payload.inmateName || null,
        payload.inmate_type || payload.inmateType || null,
        payload.father_husband_name || payload.fatherHusbandName || null,
        payload.age ? Number(payload.age) : null,
        payload.sex || null,
        payload.contact_number || payload.contactNumber || null,
        payload.address_city || payload.addressCity || null,
        payload.screening_date || payload.screeningDate || null,
        xrayResult,
        JSON.stringify(symptoms10s),
        tbPastHistory,
        payload.hiv_status || payload.hivStatus || null,
        followupRequired,
        lifecycleStatus,
        currentPhase,
        payload.remarks || null,
        nextVersion,
        user.id,
        now,
        caseId,
      ];

      const updateRes = await client.query(updateQuery, updateValues);
      const updatedCase = this.mapRowToCase(updateRes.rows[0]);

      // Insert Audit Revision
      await client.query(
        `INSERT INTO audit_revisions (
          case_id, revision_number, actor_id, actor_name, source, edit_reason, changed_fields, created_at
        ) VALUES ($1, $2, $3, $4, 'web_pwa', $5, $6, $7)`,
        [
          caseId,
          nextVersion,
          user.id,
          user.displayName || 'Coordinator Staff',
          payload.editReason || 'Amended Phase 1 screening survey record',
          JSON.stringify(payload),
          now,
        ]
      );

      return {
        success: true,
        notFound: false,
        caseRecord: updatedCase,
        recordVersion: nextVersion,
      };
    });
  }

  /**
   * Triage clinical follow-up queues for SPM / M&E workspace.
   */
  static async getFollowUpQueue(options: {
    stateCode?: string;
    queueType?: 'sputum_pending' | 'diagnosis_pending' | 'treatment_pending' | 'ltfu_review' | 'all';
    search?: string;
  }) {
    const state = options.stateCode ? normalizeStateCode(options.stateCode) : 'all';
    const queueType = options.queueType || 'all';

    let query = `
      SELECT 
        c.*, 
        f.sputum_sample_id, f.sputum_collection_date, f.test_type, f.test_result, f.test_result_date,
        f.tb_diagnosed, f.tb_diagnosis_date, f.tb_type, f.att_start_date, f.treatment_regimen,
        f.outcome_status, f.outcome_date
      FROM cases c
      LEFT JOIN follow_ups f ON c.case_id = f.case_id
      WHERE (c.followup_required = true OR c.current_phase = 'phase2')
    `;
    const params: any[] = [];

    if (state !== 'all') {
      params.push(state);
      query += ` AND c.state_code = $${params.length}`;
    }

    if (queueType === 'sputum_pending') {
      query += ` AND (f.sputum_collection_date IS NULL OR f.test_result IS NULL)`;
    } else if (queueType === 'diagnosis_pending') {
      query += ` AND f.sputum_collection_date IS NOT NULL AND (f.tb_diagnosed IS NULL OR f.tb_diagnosed = 'unknown')`;
    } else if (queueType === 'treatment_pending') {
      query += ` AND f.tb_diagnosed = 'yes' AND f.att_start_date IS NULL`;
    } else if (queueType === 'ltfu_review') {
      query += ` AND (f.outcome_status = 'ltfu' OR c.lifecycle_status = 'outcome_ltfu')`;
    }

    if (options.search && options.search.trim()) {
      params.push(`%${options.search.trim()}%`);
      query += ` AND (c.inmate_name ILIKE $${params.length} OR c.unique_id ILIKE $${params.length} OR c.district_code ILIKE $${params.length})`;
    }

    query += ` ORDER BY c.created_at DESC`;

    const res = await PostgresService.query(query, params);

    const items = res.rows.map((row) => ({
      caseId: row.case_id,
      uniqueId: row.unique_id,
      inmateName: row.inmate_name,
      stateCode: row.state_code,
      districtCode: row.district_code,
      screeningDate: row.screening_date ? row.screening_date.toISOString().split('T')[0] : '',
      serialNumber: row.serial_number,
      xrayResult: row.xray_result,
      symptomsCount: Array.isArray(row.symptoms_10s) ? row.symptoms_10s.length : 0,
      symptoms10s: row.symptoms_10s || [],
      sputumSampleId: row.sputum_sample_id,
      sputumCollectionDate: row.sputum_collection_date ? row.sputum_collection_date.toISOString().split('T')[0] : null,
      testType: row.test_type,
      testResult: row.test_result,
      tbDiagnosed: row.tb_diagnosed,
      attStartDate: row.att_start_date ? row.att_start_date.toISOString().split('T')[0] : null,
      outcomeStatus: row.outcome_status,
      lifecycleStatus: row.lifecycle_status,
      recordVersion: row.record_version,
      updatedAt: row.updated_at,
    }));

    return {
      items,
      totalItems: items.length,
      queueType,
      stateCode: state,
    };
  }

  /**
   * Update clinical follow-up details with optimistic locking and revision history.
   */
  static async updateFollowUp(
    caseId: string,
    payload: any,
    user: { id: string; displayName?: string; role?: string }
  ) {
    return PostgresService.transaction(async (client) => {
      const caseRes = await client.query(`SELECT * FROM cases WHERE case_id = $1`, [caseId]);
      if (caseRes.rows.length === 0) {
        throw new Error('Case not found');
      }
      const existingCase = caseRes.rows[0];

      // Optimistic locking verification
      if (payload.recordVersion !== undefined && Number(payload.recordVersion) !== existingCase.record_version) {
        return {
          success: false,
          conflict: true,
          currentVersion: existingCase.record_version,
          error: `Conflict: Expected version ${existingCase.record_version}, received ${payload.recordVersion}`,
        };
      }

      const nextVersion = existingCase.record_version + 1;
      const now = new Date().toISOString();

      // Update follow_ups table
      const updateFuQuery = `
        INSERT INTO follow_ups (
          case_id, referral_date, referred_facility, other_facility_name,
          sputum_sample_id, sputum_collection_date, test_type, test_result, test_result_date,
          tb_diagnosed, tb_diagnosis_date, tb_type, att_start_date, treatment_regimen,
          att_completion_date, nikshay_abha_id, nikshay_registration_date,
          outcome_status, outcome_date, outcome_details, record_version, updated_by, updated_at
        ) VALUES (
          $1, $2, $3, $4,
          $5, $6, $7, $8, $9,
          $10, $11, $12, $13, $14,
          $15, $16, $17,
          $18, $19, $20, $21, $22, $23
        )
        ON CONFLICT (case_id) DO UPDATE SET
          referral_date = COALESCE(EXCLUDED.referral_date, follow_ups.referral_date),
          referred_facility = COALESCE(EXCLUDED.referred_facility, follow_ups.referred_facility),
          other_facility_name = COALESCE(EXCLUDED.other_facility_name, follow_ups.other_facility_name),
          sputum_sample_id = COALESCE(EXCLUDED.sputum_sample_id, follow_ups.sputum_sample_id),
          sputum_collection_date = COALESCE(EXCLUDED.sputum_collection_date, follow_ups.sputum_collection_date),
          test_type = COALESCE(EXCLUDED.test_type, follow_ups.test_type),
          test_result = COALESCE(EXCLUDED.test_result, follow_ups.test_result),
          test_result_date = COALESCE(EXCLUDED.test_result_date, follow_ups.test_result_date),
          tb_diagnosed = COALESCE(EXCLUDED.tb_diagnosed, follow_ups.tb_diagnosed),
          tb_diagnosis_date = COALESCE(EXCLUDED.tb_diagnosis_date, follow_ups.tb_diagnosis_date),
          tb_type = COALESCE(EXCLUDED.tb_type, follow_ups.tb_type),
          att_start_date = COALESCE(EXCLUDED.att_start_date, follow_ups.att_start_date),
          treatment_regimen = COALESCE(EXCLUDED.treatment_regimen, follow_ups.treatment_regimen),
          att_completion_date = COALESCE(EXCLUDED.att_completion_date, follow_ups.att_completion_date),
          nikshay_abha_id = COALESCE(EXCLUDED.nikshay_abha_id, follow_ups.nikshay_abha_id),
          nikshay_registration_date = COALESCE(EXCLUDED.nikshay_registration_date, follow_ups.nikshay_registration_date),
          outcome_status = COALESCE(EXCLUDED.outcome_status, follow_ups.outcome_status),
          outcome_date = COALESCE(EXCLUDED.outcome_date, follow_ups.outcome_date),
          outcome_details = COALESCE(EXCLUDED.outcome_details, follow_ups.outcome_details),
          record_version = $21,
          updated_by = $22,
          updated_at = $23
        RETURNING *;
      `;

      const fuValues = [
        caseId,
        payload.referral_date || null,
        payload.referred_facility || null,
        payload.other_facility_name || null,
        payload.sputum_sample_id || null,
        payload.sputum_collection_date || null,
        payload.test_type || null,
        payload.test_result || null,
        payload.test_result_date || null,
        payload.tb_diagnosed || null,
        payload.tb_diagnosis_date || null,
        payload.tb_type || null,
        payload.att_start_date || null,
        payload.treatment_regimen || null,
        payload.att_completion_date || null,
        payload.nikshay_abha_id || null,
        payload.nikshay_registration_date || null,
        payload.outcome_status || null,
        payload.outcome_date || null,
        payload.outcome_details || null,
        nextVersion,
        user.id,
        now,
      ];

      const fuRes = await client.query(updateFuQuery, fuValues);

      // Determine updated lifecycle status
      let newLifecycleStatus = existingCase.lifecycle_status;
      let newPhase = existingCase.current_phase;
      if (payload.outcome_status) {
        newLifecycleStatus = `outcome_${payload.outcome_status}`;
        newPhase = 'closed';
      } else if (payload.att_start_date) {
        newLifecycleStatus = 'treatment_active';
      } else if (payload.tb_diagnosed === 'yes') {
        newLifecycleStatus = 'diagnosed_positive';
      } else if (payload.sputum_collection_date) {
        newLifecycleStatus = 'sputum_collected';
      }

      await client.query(
        `UPDATE cases SET 
          record_version = $1, 
          lifecycle_status = $2, 
          current_phase = $3, 
          updated_by = $4, 
          updated_at = $5 
        WHERE case_id = $6`,
        [nextVersion, newLifecycleStatus, newPhase, user.id, now, caseId]
      );

      // Insert Audit Revision
      await client.query(
        `INSERT INTO audit_revisions (
          case_id, revision_number, actor_id, actor_name, source, edit_reason, changed_fields, created_at
        ) VALUES ($1, $2, $3, $4, 'web_pwa', $5, $6, $7)`,
        [
          caseId,
          nextVersion,
          user.id,
          user.displayName || 'SPM / M&E Officer',
          payload.editReason || 'Follow-up clinical update',
          JSON.stringify(payload),
          now,
        ]
      );

      return {
        success: true,
        conflict: false,
        currentVersion: nextVersion,
        followup: this.mapRowToFollowUp(fuRes.rows[0]),
      };
    });
  }

  /**
   * Aggregate Live Database Statistics
   */
  static async getMetrics(stateCode?: string) {
    let query = `
      SELECT 
        COUNT(*)::int AS total_cases,
        COUNT(*) FILTER (WHERE followup_required = true)::int AS followup_required,
        COUNT(*) FILTER (WHERE current_phase = 'phase2')::int AS phase2_active,
        COUNT(*) FILTER (WHERE current_phase = 'closed')::int AS cases_closed,
        COUNT(*) FILTER (WHERE current_phase = 'phase1')::int AS phase1_only
      FROM cases
    `;
    const params: any[] = [];
    if (stateCode && stateCode !== 'all') {
      params.push(normalizeStateCode(stateCode));
      query += ` WHERE state_code = $1`;
    }

    const res = await PostgresService.query(query, params);
    const row = res.rows[0];
    return {
      totalCases: row.total_cases || 0,
      followupRequired: row.followup_required || 0,
      phase2Active: row.phase2_active || 0,
      casesClosed: row.cases_closed || 0,
      phase1Only: row.phase1_only || 0,
    };
  }

  // --- Row Mappers ---
  private static mapRowToCase(row: any): StoredCase {
    return {
      caseId: row.case_id,
      screeningSessionId: row.screening_session_id,
      closedSettingId: row.closed_setting_id,
      stateCode: row.state_code,
      districtCode: row.district_code,
      serialNumber: row.serial_number,
      uniqueId: row.unique_id,
      inmateName: row.inmate_name,
      inmateType: row.inmate_type,
      inmateTypeOther: row.inmate_type_other,
      fatherHusbandName: row.father_husband_name,
      dateOfBirth: row.date_of_birth ? row.date_of_birth.toISOString().split('T')[0] : undefined,
      age: row.age,
      sex: row.sex,
      contactNumber: row.contact_number,
      contactSkipReason: row.contact_skip_reason,
      addressBlockHouse: row.address_block_house,
      addressStreet: row.address_street,
      addressCity: row.address_city,
      addressCountry: row.address_country,
      addressState: row.address_state,
      addressDistrict: row.address_district,
      addressDistrictOther: row.address_district_other,
      addressPinCode: row.address_pin_code,
      consentObtained: row.consent_obtained,
      staffName: row.staff_name,
      screeningDate: row.screening_date ? row.screening_date.toISOString().split('T')[0] : '',
      xrayResult: row.xray_result,
      symptoms10s: Array.isArray(row.symptoms_10s) ? row.symptoms_10s : [],
      tbPastHistory: row.tb_past_history,
      hivStatus: row.hiv_status,
      artStatusAtReferral: row.art_status_at_referral,
      artNumber: row.art_number,
      followupRequired: row.followup_required,
      lifecycleStatus: row.lifecycle_status,
      currentPhase: row.current_phase,
      recordVersion: row.record_version,
      createdBy: row.created_by,
      updatedBy: row.updated_by,
      createdAt: row.created_at ? row.created_at.toISOString() : '',
      updatedAt: row.updated_at ? row.updated_at.toISOString() : '',
      remarks: row.remarks,
      xrayMetadata: typeof row.xray_metadata === 'object' ? row.xray_metadata : undefined,
    };
  }

  private static mapRowToFollowUp(row: any): StoredFollowUp {
    return {
      caseId: row.case_id,
      referralDate: row.referral_date ? row.referral_date.toISOString().split('T')[0] : undefined,
      referredFacility: row.referred_facility,
      otherFacilityName: row.other_facility_name,
      sputumSampleId: row.sputum_sample_id,
      sputumCollectionDate: row.sputum_collection_date ? row.sputum_collection_date.toISOString().split('T')[0] : undefined,
      testType: row.test_type,
      testResult: row.test_result,
      testResultDate: row.test_result_date ? row.test_result_date.toISOString().split('T')[0] : undefined,
      tbDiagnosed: row.tb_diagnosed,
      tbDiagnosisDate: row.tb_diagnosis_date ? row.tb_diagnosis_date.toISOString().split('T')[0] : undefined,
      tbType: row.tb_type,
      attStartDate: row.att_start_date ? row.att_start_date.toISOString().split('T')[0] : undefined,
      treatmentRegimen: row.treatment_regimen,
      attCompletionDate: row.att_completion_date ? row.att_completion_date.toISOString().split('T')[0] : undefined,
      nikshayAbhaId: row.nikshay_abha_id,
      nikshayRegistrationDate: row.nikshay_registration_date ? row.nikshay_registration_date.toISOString().split('T')[0] : undefined,
      outcomeStatus: row.outcome_status,
      outcomeDate: row.outcome_date ? row.outcome_date.toISOString().split('T')[0] : undefined,
      outcomeDetails: row.outcome_details,
      recordVersion: row.record_version,
      updatedBy: row.updated_by,
      updatedAt: row.updated_at ? row.updated_at.toISOString() : '',
    };
  }

  private static mapRowToRevision(row: any): StoredRevision {
    return {
      id: row.id,
      caseId: row.case_id,
      revisionNumber: row.revision_number,
      actorId: row.actor_id,
      actorName: row.actor_name,
      source: row.source,
      editReason: row.edit_reason,
      changedFields: typeof row.changed_fields === 'object' ? row.changed_fields : {},
      createdAt: row.created_at ? row.created_at.toISOString() : '',
    };
  }
}

// Export ServerDatabase as an alias pointing to PersistentDatabase
export const ServerDatabase = PersistentDatabase;
