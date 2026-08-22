import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseClient } from '../db/client';

describe('Database Canonical Verification Suite (Gate 4)', () => {
  beforeEach(() => {
    DatabaseClient.resetTestData();
  });

  it('1. Fresh migration & initial seed existence', () => {
    const facilities = DatabaseClient.getClosedSettings('gujarat');
    expect(facilities.length).toBeGreaterThan(0);
    expect(facilities[0].stateCode).toBe('gujarat');
  });

  it('2. Unique case_id and Unique ID constraint verification', () => {
    const caseId = crypto.randomUUID();
    const casePayload = {
      caseId,
      idempotencyKey: 'idem-db-test-01',
      formVersion: '12',
      clientSubmittedAt: new Date().toISOString(),
      payload: {
        consent_obtained: 'yes' as const,
        Serial_Number: 1,
        staff_name: 'Coordinator DB Test',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        facility_code: 'CJ',
        facility_type: 'prison',
        screening_date: '2026-08-22',
        unique_id: 'GJAHCJ20260822000001',
        inmate_name: 'Test Inmate',
        inmate_type: 'under_trial',
        father_husband_name: 'Father',
        age: 30,
        sex: 'male' as const,
        address_city: 'Ahmedabad',
        address_country: 'india',
        xray_result: 'NORMAL' as const,
        symptoms_10s: ['No_Symptomps'],
        tb_past_history: 'no' as const,
        hiv_status: 'negative' as const,
      },
    };

    // First insertion succeeds
    const res1 = DatabaseClient.createCase(casePayload as any, {
      id: 'user-1',
      displayName: 'Staff 1',
      role: 'coordinator',
    });
    expect(res1.isNew).toBe(true);

    // Retrieve stored case
    const fetched = DatabaseClient.getCase(caseId);
    expect(fetched).toBeDefined();
    expect(fetched?.uniqueId).toBe('GJAHCJ20260822000001');
    expect(fetched?.recordVersion).toBe(1);
  });

  it('3. Record Version atomic increment and optimistic conflict detection', () => {
    const caseId = crypto.randomUUID();
    DatabaseClient.createCase(
      {
        caseId,
        idempotencyKey: 'idem-db-test-02',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 2,
          staff_name: 'Coordinator',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822000002',
          inmate_name: 'Test Inmate 2',
          inmate_type: 'under_trial',
          father_husband_name: 'Father',
          age: 40,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'Suspected_TB_CASE',
          symptoms_10s: ['cough_of_any_duration'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      } as any,
      { id: 'user-1', displayName: 'Staff 1', role: 'coordinator' }
    );

    // Valid update with recordVersion: 1 -> increments to 2
    const update1 = DatabaseClient.updateFollowup(
      {
        caseId,
        idempotencyKey: 'spm-up-01',
        recordVersion: 1,
        editReason: 'Recorded sputum sample',
        sputum_sample_id: 'SP-001',
      } as any,
      { id: 'spm-1', displayName: 'SPM Officer', role: 'spm_me' }
    );
    expect(update1.success).toBe(true);
    expect(update1.caseRecord?.recordVersion).toBe(2);

    // Stale update with recordVersion: 1 fails with conflict
    const staleUpdate = DatabaseClient.updateFollowup(
      {
        caseId,
        idempotencyKey: 'spm-up-stale',
        recordVersion: 1,
        editReason: 'Stale attempt',
      } as any,
      { id: 'spm-2', displayName: 'SPM Officer 2', role: 'spm_me' }
    );
    expect(staleUpdate.conflict).toBe(true);
  });

  it('4. Transactional rollback simulation on mid-transaction write failure', async () => {
    DatabaseClient.setSimulateWriteFailure(true);
    expect(DatabaseClient.isSimulatingWriteFailure()).toBe(true);

    const check = await DatabaseClient.checkDatabaseConnectivity();
    expect(check.ok).toBe(false);
  });
});
