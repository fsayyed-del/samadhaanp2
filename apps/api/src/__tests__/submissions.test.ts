import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { buildServer } from '../server';
import type { FastifyInstance } from 'fastify';

describe('Fastify API Integration Suite (AFF-013, AFF-014, AFF-016)', () => {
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

  it('GET /health/live returns ok', async () => {
    const res = await fetch(`${baseUrl}/health/live`);
    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.status).toBe('ok');
  });

  it('GET /v1/sync/health returns reachable true and version metadata', async () => {
    const res = await fetch(`${baseUrl}/v1/sync/health`);
    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.reachable).toBe(true);
    expect(json.currentFormVersions['art-centre-mental-health']).toBe('1.0.0');
  });

  it('GET /v1/forms lists published form versions', async () => {
    const res = await fetch(`${baseUrl}/v1/forms`);
    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.forms.length).toBeGreaterThan(0);
    expect(json.forms[0].formId).toBe('art-centre-mental-health');
  });

  it('GET /v1/lookups/art-centres returns cascading lookup data', async () => {
    const res = await fetch(`${baseUrl}/v1/lookups/art-centres`);
    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.states.length).toBeGreaterThan(0);
    expect(json.districts.length).toBeGreaterThan(0);
    expect(json.artCentres.length).toBeGreaterThan(0);
  });

  const sampleSubmissionPayload = {
    submissionId: 'a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d',
    idempotencyKey: '98765432-10ab-4cde-8f01-23456789abcd',
    formId: 'art-centre-mental-health',
    formVersion: '1.0.0',
    lookupDatasetVersion: '2026.1.0',
    answers: {
      consent: 'agree',
      q1_state: 'state_mh',
      q2_district: 'dist_mumbai',
      q3_art_centre: 'artc_kem_mumbai',
      q4_role: 'doctor',
      q5_prevalence: '26_to_50',
      q6_conditions: ['depression', 'anxiety', 'alcohol_use'],
      q7_specialised_support: ['depression'],
      q8_vulnerable_groups: ['adolescents_young_plhiv', 'key_populations'],
      q9_care_journey_points: ['art_initiation', 'routine_refills'],
      q10_impact_matrix: {
        row_adherence: 'col_major_impact',
        row_retention: 'col_moderate_impact',
        row_timely_initiation: 'col_slight_impact',
        row_appointment_attendance: 'col_major_impact',
        row_viral_suppression: 'col_very_major_impact',
        row_quality_of_life: 'col_very_major_impact',
      },
      q11_identification_approaches: ['routine_counselling_observation', 'doctor_clinical_consultation'],
      q12_screening_tools: ['phq2_phq9', 'audit_cage'],
      q13_confidence_matrix: {
        row_recognising_common: 'col_very_confident',
        row_identifying_suicide_risk: 'col_moderately_confident',
        row_triaging_specialist: 'col_slightly_confident',
      },
      q14_service_adequacy: 'partially_adequate',
      q15_referral_pathways: 'formal_documented_pathway',
      q16_feedback_frequency: 'sometimes',
      q17_referral_destinations: ['district_hospital_psychiatry', 'tele_manas'],
      q18_primary_destination: 'district_hospital_psychiatry',
      q19_rec1: 'Integrate PHQ-2 screening into routine monthly ART dispensing.',
      q19_rec2: 'Provide periodic refresher training on suicide risk assessment for counsellors.',
      q19_rec3: 'Establish formal counter-referral protocols with District Mental Health Programmes.',
    },
    otherSpecifyValues: {},
    clientSubmittedAt: '2026-08-20T10:00:00.000Z',
  };

  it('POST /v1/submissions accepts valid submission and records canonical timestamp', async () => {
    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'test-doctor-01',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(sampleSubmissionPayload),
    });

    expect(res.status).toBe(201);
    const json = (await res.json()) as any;
    expect(json.status).toBe('accepted');
    expect(json.submissionId).toBe(sampleSubmissionPayload.submissionId);
    expect(json.canonicalAcceptedAt).toBeDefined();
  });

  it('POST /v1/submissions with duplicate Idempotency-Key returns duplicate without re-creating', async () => {
    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'test-doctor-01',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(sampleSubmissionPayload),
    });

    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.status).toBe('duplicate');
    expect(json.submissionId).toBe(sampleSubmissionPayload.submissionId);
  });

  it('POST /v1/submissions rejects invalid questionnaire responses with 422', async () => {
    const invalidPayload = {
      ...sampleSubmissionPayload,
      submissionId: 'b2c3d4e5-f6a7-4b5c-9d0e-1f2a3b4c5d6e',
      idempotencyKey: '87654321-01ba-4def-9012-3456789abcde',
      answers: {
        ...sampleSubmissionPayload.answers,
        q19_rec1: '', // Missing required recommendation
      },
    };

    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': invalidPayload.idempotencyKey,
        'x-user-id': 'test-doctor-01',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(invalidPayload),
    });

    expect(res.status).toBe(422);
    const json = (await res.json()) as any;
    expect(json.validationErrors['q19_rec1']).toBeDefined();
  });

  it('GET /v1/submissions/:id retrieves accepted submission with export status', async () => {
    const res = await fetch(`${baseUrl}/v1/submissions/${sampleSubmissionPayload.submissionId}`);

    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.submissionId).toBe(sampleSubmissionPayload.submissionId);
    expect(json.exportStatus).toBe('pending');
  });

  it('GET /v1/admin/export-jobs and POST retry with administrator role', async () => {
    const listRes = await fetch(`${baseUrl}/v1/admin/export-jobs`, {
      headers: {
        'x-user-id': 'test-admin',
        'x-user-role': 'administrator',
      },
    });
    expect(listRes.status).toBe(200);
    const listJson = (await listRes.json()) as any;
    expect(listJson.exportJobs.length).toBeGreaterThan(0);

    const firstJob = listJson.exportJobs[0];
    const retryRes = await fetch(`${baseUrl}/v1/admin/export-jobs/${firstJob.jobId}/retry`, {
      method: 'POST',
      headers: {
        'x-user-id': 'test-admin',
        'x-user-role': 'administrator',
      },
    });
    expect(retryRes.status).toBe(200);
  });
});
