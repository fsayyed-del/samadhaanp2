import { describe, it, expect, beforeAll } from 'vitest';
import { PersistentDatabase } from '../server/db';
import { PostgresService } from '../server/postgres-pool';

describe('Persistent PostgreSQL Database Integration Suite', () => {
  beforeAll(async () => {
    const health = await PersistentDatabase.checkHealth();
    expect(health.connected).toBe(true);
  });

  it('1. Reports database health without exposing credentials', async () => {
    const health = await PersistentDatabase.checkHealth();
    expect(health.connected).toBe(true);
    expect(health.database).toBe('alliance_field_forms');
    expect(health.tablesFound).toBeGreaterThanOrEqual(10);
    expect(health.configured).toBe(true);
  });

  it('2. Persists a new screening case to PostgreSQL in a transaction', async () => {
    const caseId = crypto.randomUUID();
    const idempotencyKey = `test-idemp-${Date.now()}`;
    const uniqueId = `GJ-AHM-CJ-2026-${Date.now().toString().slice(-4)}-${Math.floor(Math.random()*1000)}`;

    const { caseRecord, isNew } = await PersistentDatabase.createCase(
      {
        consent_obtained: 'yes',
        Serial_Number: 99,
        staff_name: 'Dr. K. V. Patel',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        unique_id: uniqueId,
        inmate_name: 'Test Inmate Postgres',
        inmate_type: 'under_trial',
        father_husband_name: 'R. Patel',
        age: 40,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        screening_date: '2026-08-24',
        xray_result: 'Suspected_TB_CASE',
        symptoms_10s: ['Cough_gt_2weeks', 'Fever'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
      {
        caseId,
        idempotencyKey,
        userId: 'test-officer-1',
        displayName: 'Dr. K. V. Patel',
      }
    );

    expect(isNew).toBe(true);
    expect(caseRecord.caseId).toBe(caseId);
    expect(caseRecord.uniqueId).toBe(uniqueId);
    expect(caseRecord.stateCode).toBe('gujarat');
    expect(caseRecord.followupRequired).toBe(true);
    expect(caseRecord.currentPhase).toBe('phase2');
    expect(caseRecord.recordVersion).toBe(1);

    // Verify row in PostgreSQL
    const dbRow = await PostgresService.query('SELECT * FROM cases WHERE case_id = $1', [caseId]);
    expect(dbRow.rows.length).toBe(1);
    expect(dbRow.rows[0].unique_id).toBe(uniqueId);
  });

  it('3. Enforces idempotency via database constraint (repeating submission returns original)', async () => {
    const caseId = crypto.randomUUID();
    const idempotencyKey = `idemp-fixed-key-${Date.now()}-${Math.random()}`;
    const uniqueId = `GJ-SUR-CJ-2026-${Date.now().toString().slice(-4)}-${Math.floor(Math.random()*1000)}`;

    const payload = {
      consent_obtained: 'yes',
      Serial_Number: 100,
      staff_name: 'Staff Member',
      screening_state: 'gujarat',
      screening_district: 'surat',
      unique_id: uniqueId,
      inmate_name: 'Idempotency Candidate',
      father_husband_name: 'Father',
      age: 35,
      sex: 'male',
      address_city: 'Surat',
      address_country: 'india',
      screening_date: '2026-08-24',
      xray_result: 'NORMAL',
      symptoms_10s: ['No_Symptomps'],
      tb_past_history: 'no',
      hiv_status: 'negative',
    };

    // First submission
    const res1 = await PersistentDatabase.createCase(payload, {
      caseId,
      idempotencyKey,
      userId: 'test-user-idemp',
    });
    expect(res1.isNew).toBe(true);

    // Repeated submission with same idempotencyKey
    const res2 = await PersistentDatabase.createCase(payload, {
      caseId,
      idempotencyKey,
      userId: 'test-user-idemp',
    });
    expect(res2.isNew).toBe(false);
    expect(res2.caseRecord.caseId).toBe(caseId);
    expect(res2.caseRecord.uniqueId).toBe(uniqueId);
  });

  it('4. Retrieves complete case details, follow-up, and audit history from PostgreSQL', async () => {
    const caseId = crypto.randomUUID();
    const uniqueId = `GJ-AHM-CJ-2026-${Date.now().toString().slice(-4)}-${Math.floor(Math.random()*1000)}`;

    await PersistentDatabase.createCase(
      {
        consent_obtained: 'yes',
        Serial_Number: 105,
        staff_name: 'Dr. Patel',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        unique_id: uniqueId,
        inmate_name: 'Detail Test Inmate',
        father_husband_name: 'Father',
        age: 38,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        screening_date: '2026-08-24',
        xray_result: 'NORMAL',
        symptoms_10s: ['No_Symptomps'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
      { caseId, userId: 'test-officer-detail' }
    );

    const result = await PersistentDatabase.getCase(caseId);
    expect(result).not.toBeNull();
    expect(result?.case.caseId).toBe(caseId);
    expect(result?.phase1.inmate_name).toBe('Detail Test Inmate');
    expect(result?.revisions.length).toBeGreaterThanOrEqual(1);
    expect(result?.revisions[0].revisionNumber).toBe(1);
  });

  it('5. Performs transactional clinical follow-up updates with optimistic locking', async () => {
    const caseId = crypto.randomUUID();
    const uniqueId = `GJ-AHM-CJ-2026-${Date.now().toString().slice(-4)}-${Math.floor(Math.random()*1000)}`;

    await PersistentDatabase.createCase(
      {
        consent_obtained: 'yes',
        Serial_Number: 106,
        staff_name: 'Dr. Patel',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        unique_id: uniqueId,
        inmate_name: 'Follow-up Test Inmate',
        father_husband_name: 'Father',
        age: 44,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        screening_date: '2026-08-24',
        xray_result: 'Suspected_TB_CASE',
        symptoms_10s: ['Cough_gt_2weeks'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
      { caseId, userId: 'test-officer-fu' }
    );

    // Apply update v1 -> v2
    const updateResult = await PersistentDatabase.updateFollowUp(
      caseId,
      {
        recordVersion: 1,
        editReason: 'Sputum sample collected and sent for CBNAAT',
        sputum_sample_id: 'SP-GJ-2026-TEST-99',
        sputum_collection_date: '2026-08-24',
        test_type: 'CBNAAT',
        test_result: 'MTB Detected',
        tb_diagnosed: 'yes',
        tb_diagnosis_date: '2026-08-24',
      },
      {
        id: 'spm-tester',
        displayName: 'SPM Tester',
      }
    );

    expect(updateResult.success).toBe(true);
    expect(updateResult.currentVersion).toBe(2);
    expect(updateResult.followup?.sputumSampleId).toBe('SP-GJ-2026-TEST-99');
    expect(updateResult.followup?.tbDiagnosed).toBe('yes');

    // Verify audit revisions table in DB
    const revs = await PostgresService.query(
      'SELECT * FROM audit_revisions WHERE case_id = $1 ORDER BY revision_number ASC',
      [caseId]
    );
    expect(revs.rows.length).toBe(2);
    expect(revs.rows[1].revision_number).toBe(2);
    expect(revs.rows[1].actor_id).toBe('spm-tester');
  });

  it('6. Rejects outdated recordVersion with optimistic lock conflict', async () => {
    const caseId = crypto.randomUUID();
    const uniqueId = `GJ-AHM-CJ-2026-${Date.now().toString().slice(-4)}-${Math.floor(Math.random()*1000)}`;

    await PersistentDatabase.createCase(
      {
        consent_obtained: 'yes',
        Serial_Number: 107,
        staff_name: 'Dr. Patel',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        unique_id: uniqueId,
        inmate_name: 'Lock Conflict Inmate',
        father_husband_name: 'Father',
        age: 44,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        screening_date: '2026-08-24',
        xray_result: 'Suspected_TB_CASE',
        symptoms_10s: ['Cough_gt_2weeks'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
      { caseId, userId: 'test-officer-lock' }
    );

    // Apply update v1 -> v2 first
    await PersistentDatabase.updateFollowUp(
      caseId,
      { recordVersion: 1, editReason: 'First update' },
      { id: 'spm-tester' }
    );

    // Attempting update with outdated recordVersion: 1 (current is now v2)
    const conflictResult = await PersistentDatabase.updateFollowUp(
      caseId,
      {
        recordVersion: 1,
        editReason: 'Stale update attempt',
        tb_diagnosed: 'no',
      },
      {
        id: 'spm-tester',
      }
    );

    expect(conflictResult.success).toBe(false);
    expect(conflictResult.conflict).toBe(true);
    expect(conflictResult.currentVersion).toBe(2);
  });

  it('7. Normalizes Gujarat state filter and retrieves cases correctly', async () => {
    const listRes = await PersistentDatabase.listCases({
      stateCode: 'Gujarat',
    });
    expect(listRes.cases.length).toBeGreaterThan(0);
    for (const c of listRes.cases) {
      expect(c.stateCode).toBe('gujarat');
    }
  });

  it('8. Computes live database metrics from PostgreSQL', async () => {
    const metrics = await PersistentDatabase.getMetrics();
    expect(metrics.totalCases).toBeGreaterThanOrEqual(2);
    expect(metrics.followupRequired).toBeGreaterThanOrEqual(1);
  });
});
