import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import type { FastifyInstance } from 'fastify';

describe('Samadhaan Phase 2 API Integration Test Suite', () => {
  let app: FastifyInstance;
  let baseUrl: string;

  beforeAll(async () => {
    app = buildServer();
    baseUrl = await app.listen({ port: 0, host: '127.0.0.1' });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    DatabaseClient.resetForTesting();
  });

  it('GET /health/ready should return 200 and healthy status', async () => {
    const res = await fetch(`${baseUrl}/health/ready`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('ok');
    expect(body.ready).toBe(true);
  });

  it('Coordinator can create a Phase 1 screening case in assigned scope', async () => {
    const caseId = crypto.randomUUID();
    const idempotencyKey = 'key-coord-001';

    const res = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-user-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId,
        idempotencyKey,
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 101,
          staff_name: 'Dr. Coordinator',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822100000',
          inmate_name: 'Ramesh Patel',
          inmate_type: 'under_trial',
          father_husband_name: 'Kanti Patel',
          age: 38,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          address_state: 'gujarat',
          address_district: 'ahmedabad',
          xray_result: 'Suspected_TB_CASE',
          symptoms_10s: ['cough_of_any_duration', 'fever'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      }),
    });

    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.caseId).toBe(caseId);
    expect(body.uniqueId).toBe('GJAHCJ20260822100000');
    expect(body.recordVersion).toBe(1);
    expect(body.followupRequired).toBe(true);
    expect(body.currentPhase).toBe('phase2');

    // Verify outbox job was queued for sheets export
    const outboxJobs = DatabaseClient.claimOutboxBatch('sheets_export', 10);
    expect(outboxJobs.length).toBe(1);
    expect(outboxJobs[0].caseId).toBe(caseId);
  });

  it('Idempotent retry with identical payload returns cached 201 response', async () => {
    const caseId = crypto.randomUUID();
    const idempotencyKey = 'key-coord-idempotent';

    const casePayload = {
      caseId,
      idempotencyKey,
      formVersion: '12',
      clientSubmittedAt: new Date().toISOString(),
      payload: {
        consent_obtained: 'yes',
        Serial_Number: 102,
        staff_name: 'Dr. Coordinator',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        facility_code: 'CJ',
        facility_type: 'prison',
        screening_date: '2026-08-22',
        unique_id: 'GJAHCJ20260822100001',
        inmate_name: 'Suresh Kumar',
        inmate_type: 'convicted',
        father_husband_name: 'Mohan Kumar',
        age: 42,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        xray_result: 'NORMAL',
        symptoms_10s: ['No_Symptomps'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
    };

    const firstRes = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-user-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify(casePayload),
    });
    expect(firstRes.status).toBe(201);

    // Second call with same idempotency key
    const secondRes = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-user-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify(casePayload),
    });
    expect(secondRes.status).toBe(201);
    const body = await secondRes.json();
    expect(body.uniqueId).toBe('GJAHCJ20260822100001');
  });

  it('Scope Guard: Coordinator cannot submit case for unauthorized state', async () => {
    const res = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-gujarat-only',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId: crypto.randomUUID(),
        idempotencyKey: 'key-scope-violation',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 103,
          staff_name: 'Dr. Coordinator',
          screening_state: 'maharashtra', // Scope violation
          screening_district: 'pune',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'MHPUCJ20260822100002',
          inmate_name: 'Anil Deshmukh',
          inmate_type: 'under_trial',
          father_husband_name: 'Sunil Deshmukh',
          age: 30,
          sex: 'male',
          address_city: 'Pune',
          address_country: 'india',
          xray_result: 'NORMAL',
          symptoms_10s: ['No_Symptomps'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      }),
    });

    expect(res.status).toBe(403);
    const body = await res.json();
    expect(body.code).toBe('SCOPE_ACCESS_DENIED');
  });

  it('Role Guard: Coordinator CANNOT access Phase 2 follow-up queue or mutations', async () => {
    const queueRes = await fetch(`${baseUrl}/api/follow-up/queue`, {
      method: 'GET',
      headers: {
        'x-user-id': 'coord-user-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
    });
    expect(queueRes.status).toBe(403);

    const updateRes = await fetch(`${baseUrl}/api/follow-up/${crypto.randomUUID()}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-user-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'key-unauth-update',
        recordVersion: 1,
        editReason: 'Attempting follow-up update',
        tb_diagnosed: 'yes',
      }),
    });
    expect(updateRes.status).toBe(403);
  });

  it('Role Guard: Coordinator CANNOT approve Sheet import batches', async () => {
    const approveRes = await fetch(`${baseUrl}/api/sheets/import-batches/${crypto.randomUUID()}/approve`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-user-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({}),
    });
    expect(approveRes.status).toBe(403);
  });

  it('SPM / M&E can view follow-up queue and update Phase 2 fields with optimistic locking', async () => {
    // 1. Create a suspected case
    const caseId = crypto.randomUUID();
    const createRes = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'admin-1',
        'x-user-role': 'administrator',
      },
      body: JSON.stringify({
        caseId,
        idempotencyKey: 'key-initial-case',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 201,
          staff_name: 'Field Volunteer',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822200001',
          inmate_name: 'Vijay Verma',
          inmate_type: 'under_trial',
          father_husband_name: 'Prakash Verma',
          age: 45,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'Suspected_TB_CASE',
          symptoms_10s: ['cough_of_any_duration'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      }),
    });
    expect(createRes.status).toBe(201);

    // 2. SPM/M&E fetches queue
    const queueRes = await fetch(`${baseUrl}/api/follow-up/queue?state=gujarat`, {
      method: 'GET',
      headers: {
        'x-user-id': 'spm-user-1',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
    });
    expect(queueRes.status).toBe(200);
    const queueBody = await queueRes.json();
    expect(queueBody.totalItems).toBe(1);
    expect(queueBody.items[0].caseId).toBe(caseId);

    // 3. SPM/M&E updates sputum and diagnosis with recordVersion: 1
    const updateRes = await fetch(`${baseUrl}/api/follow-up/${caseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-user-1',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'spm-update-001',
        recordVersion: 1,
        editReason: 'Recorded sputum sample and CBNAAT confirmation',
        sputum_sample_id: 'SP-2026-001',
        sputum_collection_date: '2026-08-23',
        test_type: 'CBNAAT',
        test_result: 'MTB Detected, Rif Resistance Not Detected',
        test_result_date: '2026-08-23',
        tb_diagnosed: 'yes',
        tb_diagnosis_date: '2026-08-23',
        tb_type: 'Pulmonary_tuberculosis_(PTB)',
        att_start_date: '2026-08-24',
        treatment_regimen: '2HZE/4HR',
        nikshay_abha_id: 'NK-12345678901234',
      }),
    });

    expect(updateRes.status).toBe(200);
    const updateBody = await updateRes.json();
    expect(updateBody.recordVersion).toBe(2);
    expect(updateBody.lifecycleStatus).toBe('treatment_active');

    // 4. Stale update with recordVersion: 1 returns 409 Conflict
    const staleRes = await fetch(`${baseUrl}/api/follow-up/${caseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-user-2',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'spm-update-stale',
        recordVersion: 1, // Stale! Current version is now 2
        editReason: 'Concurrent update with stale version',
        outcome_status: 'cured',
      }),
    });

    expect(staleRes.status).toBe(409);
    const staleBody = await staleRes.json();
    expect(staleBody.code).toBe('RECORD_VERSION_CONFLICT');
  });
});
