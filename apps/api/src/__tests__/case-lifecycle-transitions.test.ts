import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import type { FastifyInstance } from 'fastify';

describe('Complete Phase 1 to Phase 2 Lifecycle & Audit Trail Suite (Gate 6)', () => {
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
    DatabaseClient.resetTestData();
  });

  it('Complete Lifecycle: Phase 1 Entry -> Triage Queue -> Referral -> Sputum -> Diagnosis -> ATT -> Outcome -> Audit Log', async () => {
    const caseId = crypto.randomUUID();

    // Step 1: Coordinator completes Phase 1 Case
    const p1Res = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-ahmedabad-01',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId,
        idempotencyKey: 'idem-lifecycle-01',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 501,
          staff_name: 'Peer Volunteer Patel',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822500001',
          inmate_name: 'Bhavesh Parmar',
          inmate_type: 'under_trial',
          father_husband_name: 'Ketan Parmar',
          age: 44,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'Suspected_TB_CASE',
          symptoms_10s: ['cough_of_any_duration', 'fever', 'weight_loss'],
          tb_past_history: 'yes',
          hiv_status: 'negative',
        },
      }),
    });
    expect(p1Res.status).toBe(201);
    const p1Data = await p1Res.json();
    expect(p1Data.followupRequired).toBe(true);
    expect(p1Data.currentPhase).toBe('phase2');

    // Step 2: Eligible case appears in SPM/M&E follow-up queue
    const queueRes = await fetch(`${baseUrl}/api/follow-up/queue?state=gujarat&queueType=all`, {
      headers: {
        'x-user-id': 'spm-gujarat-01',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
    });
    expect(queueRes.status).toBe(200);
    const queueData = await queueRes.json();
    const queuedCase = queueData.items.find((i: any) => i.caseId === caseId);
    expect(queuedCase).toBeDefined();
    expect(queuedCase.inmateName).toBe('Bhavesh Parmar');

    // Step 3: SPM/M&E records Referral
    const refRes = await fetch(`${baseUrl}/api/follow-up/${caseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-gujarat-01',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'idem-step-ref',
        recordVersion: 1,
        editReason: 'Referred inmate to Designated Microscopy Centre',
        referral_date: '2026-08-23',
        referred_facility: 'dmc',
      }),
    });
    expect(refRes.status).toBe(200);
    const refData = await refRes.json();
    expect(refData.recordVersion).toBe(2);

    // Step 4: SPM/M&E records Sputum Collection & CBNAAT Result
    const spuRes = await fetch(`${baseUrl}/api/follow-up/${caseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-gujarat-01',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'idem-step-spu',
        recordVersion: 2,
        editReason: 'Sputum collected and CBNAAT GeneXpert MTB detected',
        sputum_sample_id: 'SP-GJ-2026-099',
        sputum_collection_date: '2026-08-23',
        test_type: 'CBNAAT',
        test_result: 'MTB Detected, Rif Resistance Not Detected',
        test_result_date: '2026-08-24',
      }),
    });
    expect(spuRes.status).toBe(200);
    const spuData = await spuRes.json();
    expect(spuData.recordVersion).toBe(3);

    // Step 5: SPM/M&E records TB Diagnosis & ATT Start
    const attRes = await fetch(`${baseUrl}/api/follow-up/${caseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-gujarat-01',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'idem-step-att',
        recordVersion: 3,
        editReason: 'Confirmed Pulmonary TB and initiated 4FDC regimen',
        tb_diagnosed: 'yes',
        tb_diagnosis_date: '2026-08-24',
        tb_type: 'Pulmonary_tuberculosis_(PTB)',
        att_start_date: '2026-08-25',
        treatment_regimen: '4FDC',
        nikshay_abha_id: '99887766554433',
      }),
    });
    expect(attRes.status).toBe(200);
    const attData = await attRes.json();
    expect(attData.recordVersion).toBe(4);
    expect(attData.lifecycleStatus).toBe('treatment_active');

    // Step 6: SPM/M&E records final Cured Outcome
    const outRes = await fetch(`${baseUrl}/api/follow-up/${caseId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-gujarat-01',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        idempotencyKey: 'idem-step-out',
        recordVersion: 4,
        editReason: 'Inmate completed 6 months ATT and repeat smear is negative. Cured.',
        outcome_status: 'cured',
        outcome_date: '2027-02-25',
        att_completion_date: '2027-02-25',
      }),
    });
    expect(outRes.status).toBe(200);
    const outData = await outRes.json();
    expect(outData.recordVersion).toBe(5);
    expect(outData.lifecycleStatus).toBe('outcome_cured');
    expect(outData.currentPhase).toBe('closed');

    // Step 7: Verify complete audit trail
    const auditRes = await fetch(`${baseUrl}/api/cases/${caseId}`, {
      headers: {
        'x-user-id': 'spm-gujarat-01',
        'x-user-role': 'spm_me',
      },
    });
    expect(auditRes.status).toBe(200);
    const auditData = await auditRes.json();
    expect(auditData.revisions.length).toBe(5); // Initial + 4 Follow-up updates
    expect(auditData.revisions[0].editReason).toBe('Initial Phase 1 screening submission');
    expect(auditData.revisions[4].editReason).toContain('Cured');
  });
});
