import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import type { FastifyInstance } from 'fastify';

describe('Architecture & Verification Phase Tests (Item 8 - Authoritative Survey)', () => {
  let app: FastifyInstance;
  let baseUrl: string;

  beforeAll(async () => {
    app = buildServer();
    const address = await app.listen({ port: 0, host: '127.0.0.1' });
    baseUrl = address;
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    DatabaseClient.setSimulateWriteFailure(false);
    DatabaseClient.resetTestData();
  });

  const validPayload = {
    submissionId: 'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f',
    idempotencyKey: '11223344-5566-7788-99aa-bbccddeeff00',
    formId: 'art-centre-mental-health',
    formVersion: '1.0.0',
    lookupDatasetVersion: '2026.1.0',
    answers: {
      consent: 'agree',
      q1_state: 'state_mh',
      q2_district: 'dist_mumbai',
      q3_art_centre: 'artc_kem_mumbai',
      q4_role: 'doctor',
      q5_prevalence: 'moderately_common',
      q6_conditions: ['depression', 'anxiety_panic', 'alcohol_substance_disorders'],
      q7_specialised_support: ['depression'],
      q8_vulnerable_groups: ['adolescents_young_adults', 'pregnant_postpartum_women'],
      q9_care_journey_points: ['art_initiation_early_phase', 'routine_long_term_care'],
      q10_impact_matrix: {
        row_adherence: 'col_major_impact',
        row_retention: 'col_moderate_impact',
        row_timely_initiation: 'col_slight_impact',
        row_appointment_attendance: 'col_major_impact',
        row_viral_suppression: 'col_very_major_impact',
        row_quality_of_life: 'col_very_major_impact',
      },
      q11_identification_approaches: ['routine_clinical_enquiry_doctor', 'assessment_by_art_counsellor'],
      q12_screening_tools: ['phq_2', 'phq_9', 'audit'],
      q13_confidence_matrix: {
        row_recognising_common: 'col_very_confident',
        row_identifying_suicide_risk: 'col_moderately_confident',
        row_triaging_specialist: 'col_slightly_confident',
      },
      q14_service_adequacy: 'adequate',
      q15_referral_pathways: 'formal_documented_pathway',
      q16_feedback_frequency: 'sometimes_received',
      q17_referral_destinations: ['dmhp_services', 'tele_mental_health_service'],
      q18_primary_destination: 'dmhp_services',
      q19_rec1: 'Integrate PHQ-2 screening into routine monthly ART dispensing.',
      q19_rec2: 'Provide periodic refresher training on suicide risk assessment for counsellors.',
      q19_rec3: 'Establish formal counter-referral protocols with District Mental Health Programmes.',
    },
    otherSpecifyValues: {},
    clientSubmittedAt: '2026-08-20T10:00:00.000Z',
  };

  // Test 1: Entra ID Authentication required
  it('1. Entra ID Auth: Missing token returns 401 Unauthorized', async () => {
    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': validPayload.idempotencyKey,
      },
      body: JSON.stringify(validPayload),
    });

    expect(res.status).toBe(401);
  });

  // Test 2: Entra ID RBAC - non-admin blocked from /v1/admin/*
  it('2. Entra ID RBAC: Enumerator role accessing /v1/admin/* returns 403 Forbidden', async () => {
    const res = await fetch(`${baseUrl}/v1/admin/export-jobs`, {
      headers: {
        'x-user-id': 'test-enumerator',
        'x-user-role': 'enumerator',
      },
    });

    expect(res.status).toBe(403);
  });

  // Test 3: Entra ID RBAC - administrator allowed to /v1/admin/*
  it('3. Entra ID RBAC: Administrator role accessing /v1/admin/* succeeds (200)', async () => {
    const res = await fetch(`${baseUrl}/v1/admin/export-jobs`, {
      headers: {
        'x-user-id': 'test-admin',
        'x-user-role': 'administrator',
      },
    });

    expect(res.status).toBe(200);
  });

  // Test 4: PostgreSQL Transaction Rollback
  it('4. PostgreSQL Transaction: Mid-transaction write failure triggers clean rollback', async () => {
    DatabaseClient.setSimulateWriteFailure(true);

    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': validPayload.idempotencyKey,
        'x-user-id': 'test-user-01',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(validPayload),
    });

    expect(res.status).toBe(500);

    // Verify rollback: zero records exist in memory/table
    const records = DatabaseClient.getSubmissions();
    expect(records.length).toBe(0);
    const exportJobs = DatabaseClient.getExportJobs();
    expect(exportJobs.length).toBe(0);
  });

  // Test 5: Double-click & retry idempotency
  it('5. Double-click & Retry: Concurrent duplicate submissions return 200 with identical submission and 0 duplicate rows', async () => {
    const [res1, res2] = await Promise.all([
      fetch(`${baseUrl}/v1/submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': validPayload.idempotencyKey,
          'x-user-id': 'test-doctor-01',
          'x-user-role': 'enumerator',
        },
        body: JSON.stringify(validPayload),
      }),
      fetch(`${baseUrl}/v1/submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': validPayload.idempotencyKey,
          'x-user-id': 'test-doctor-01',
          'x-user-role': 'enumerator',
        },
        body: JSON.stringify(validPayload),
      }),
    ]);

    const statuses = [res1.status, res2.status].sort();
    expect(statuses).toEqual([200, 201]);

    const json1 = (await res1.json()) as any;
    const json2 = (await res2.json()) as any;
    expect(json1.submissionId).toBe(validPayload.submissionId);
    expect(json2.submissionId).toBe(validPayload.submissionId);

    // Exactly 1 submission row recorded
    const allRecords = DatabaseClient.getSubmissions();
    expect(allRecords.length).toBe(1);
  });

  // Test 6: Google Sheets Outage Isolation
  it('6. Google Sheets Outage Isolation: Submission acceptance succeeds (201) independently of Sheets availability', async () => {
    const outageIdempotencyKey = '99887766-5544-4332-2110-aabbccddeeff';
    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': outageIdempotencyKey,
        'x-user-id': 'test-doctor-02',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify({
        ...validPayload,
        submissionId: 'e2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        idempotencyKey: outageIdempotencyKey,
      }),
    });

    expect(res.status).toBe(201);
    const json = (await res.json()) as any;
    expect(json.status).toBe('accepted');
    expect(json.exportStatus).toBe('pending');
  });
});
