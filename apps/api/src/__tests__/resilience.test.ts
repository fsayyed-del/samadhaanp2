import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'bun:test';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import { ArtCentreSurveyV1 } from '@aff/form-schema';
import type { FastifyInstance } from 'fastify';

function makeMockJwt(userId: string, roles: string[] = ['enumerator']) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      oid: userId,
      roles,
      exp: Math.floor(Date.now() / 1000) + 3600,
    }),
  ).toString('base64url');
  return `${header}.${payload}.mock-signature`;
}

describe('API Robustness & Resilience Suite (Part 2 Hardening)', () => {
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

  const validAnswers = {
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
    q19_rec1: 'Integrate screening into routine dispensing',
    q19_rec2: 'Refresher training for counsellors',
    q19_rec3: 'Establish counter-referral protocols',
  };

  it('1. Deep readiness check: /health/ready returns 200 when DB storage is responsive', async () => {
    const res = await fetch(`${baseUrl}/health/ready`);
    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.status).toBe('ok');
    expect(json.ready).toBe(true);
    expect(typeof json.latencyMs).toBe('number');
  });

  it('2. Deep readiness check: /health/ready returns 503 when DB connectivity is interrupted', async () => {
    DatabaseClient.setSimulateWriteFailure(true);
    const res = await fetch(`${baseUrl}/health/ready`);
    expect(res.status).toBe(503);
    const json = (await res.json()) as any;
    expect(json.status).toBe('unhealthy');
    expect(json.ready).toBe(false);
  });

  it('3. Concurrency Burst: 10 concurrent submissions with identical Idempotency-Key yield 0 duplicate rows', async () => {
    const caseId = '99999999-9999-4999-8999-999999999999';
    const idempotencyKey = 'idem-burst-concurrency-test-1';

    const payload = {
      caseId,
      idempotencyKey,
      formVersion: '12',
      clientSubmittedAt: new Date().toISOString(),
      payload: {
        consent_obtained: 'yes',
        Serial_Number: 999,
        staff_name: 'Coordinator Tester',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        facility_code: 'CJ',
        facility_type: 'prison',
        screening_date: '2026-08-22',
        unique_id: 'GJAHCJ20260822999999',
        inmate_name: 'Burst Concurrency Inmate',
        inmate_type: 'under_trial',
        father_husband_name: 'Father Name',
        age: 35,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        xray_result: 'NORMAL',
        symptoms_10s: ['No_Symptomps'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
    };

    // Dispatch 10 parallel requests simultaneously
    const requests = Array.from({ length: 10 }).map(() =>
      fetch(`${baseUrl}/api/cases`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'coord-burst-1',
          'x-user-role': 'coordinator',
          'x-user-state': 'gujarat',
        },
        body: JSON.stringify(payload),
      }),
    );

    const responses = await Promise.all(requests);
    const statusCodes = responses.map((r) => r.status);

    // Every response must be 201 (created or idempotent cached return)
    for (const code of statusCodes) {
      expect([200, 201]).toContain(code);
    }

    // Exactly 1 submission row stored in database
    const stored = DatabaseClient.getSubmissions();
    expect(stored.length).toBe(1);
    expect(stored[0].caseId).toBe(caseId);

    // Exactly 1 export outbox job enqueued
    const jobs = DatabaseClient.getExportJobs();
    expect(jobs.length).toBe(1);
    expect(jobs[0].caseId).toBe(caseId);
  });

  it('4. Rejects payloads exceeding size limits with 413 or 400', async () => {
    const hugeText = 'A'.repeat(1.5 * 1024 * 1024);
    const oversizePayload = {
      caseId: '88888888-8888-4888-8888-888888888888',
      idempotencyKey: 'idem-oversize-1',
      formVersion: '12',
      clientSubmittedAt: new Date().toISOString(),
      payload: {
        consent_obtained: 'yes',
        Serial_Number: 999,
        staff_name: hugeText,
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        facility_code: 'CJ',
        facility_type: 'prison',
        screening_date: '2026-08-22',
        unique_id: 'GJAHCJ20260822888888',
        inmate_name: 'Oversize Inmate',
        inmate_type: 'under_trial',
        father_husband_name: 'Father',
        age: 35,
        sex: 'male',
        address_city: 'Ahmedabad',
        address_country: 'india',
        xray_result: 'NORMAL',
        symptoms_10s: ['No_Symptomps'],
        tb_past_history: 'no',
        hiv_status: 'negative',
      },
    };

    const res = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-burst-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify(oversizePayload),
    });

    expect([413, 400]).toContain(res.status);
  });
});
