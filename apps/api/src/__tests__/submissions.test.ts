import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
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

  beforeEach(() => {
    DatabaseClient.resetTestData();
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

  it('POST /v1/submissions accepts valid submission and records canonical timestamp', async () => {
    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'doc-123',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(sampleSubmissionPayload),
    });

    expect(res.status).toBe(201);
    const json = (await res.json()) as any;
    expect(json.status).toBe('accepted');
    expect(json.submissionId).toBe(sampleSubmissionPayload.submissionId);
    expect(json.canonicalAcceptedAt).toBeDefined();
    expect(json.exportStatus).toBe('pending');
  });

  it('POST /v1/submissions with duplicate Idempotency-Key returns duplicate without re-creating', async () => {
    // First submission
    await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'doc-123',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(sampleSubmissionPayload),
    });

    // Duplicate submission
    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'doc-123',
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
      submissionId: 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e',
      idempotencyKey: '87654321-10ab-4cde-8f01-23456789abcd',
      answers: {
        ...sampleSubmissionPayload.answers,
        q1_state: undefined, // Missing required field
      },
    };

    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': invalidPayload.idempotencyKey,
        'x-user-id': 'doc-123',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(invalidPayload),
    });

    expect(res.status).toBe(422);
    const json = (await res.json()) as any;
    expect(json.error).toBe('Unprocessable Entity');
    expect(json.validationErrors).toBeDefined();
  });

  it('GET /v1/submissions/:id retrieves accepted submission with export status', async () => {
    // Create submission
    await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'doc-123',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(sampleSubmissionPayload),
    });

    const res = await fetch(`${baseUrl}/v1/submissions/${sampleSubmissionPayload.submissionId}`, {
      headers: {
        'x-user-id': 'doc-123',
        'x-user-role': 'enumerator',
      },
    });

    expect(res.status).toBe(200);
    const json = (await res.json()) as any;
    expect(json.submissionId).toBe(sampleSubmissionPayload.submissionId);
    expect(json.exportStatus).toBe('pending');
  });

  it('GET /v1/admin/export-jobs and POST retry with administrator role', async () => {
    // Create submission to generate export outbox job
    await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': sampleSubmissionPayload.idempotencyKey,
        'x-user-id': 'doc-123',
        'x-user-role': 'enumerator',
      },
      body: JSON.stringify(sampleSubmissionPayload),
    });

    // List jobs
    const listRes = await fetch(`${baseUrl}/v1/admin/export-jobs`, {
      headers: {
        'x-user-id': 'admin-01',
        'x-user-role': 'administrator',
      },
    });
    expect(listRes.status).toBe(200);
    const listJson = (await listRes.json()) as any;
    expect(listJson.exportJobs.length).toBeGreaterThan(0);

    const jobId = listJson.exportJobs[0].jobId;

    // Retry job
    const retryRes = await fetch(`${baseUrl}/v1/admin/export-jobs/${jobId}/retry`, {
      method: 'POST',
      headers: {
        'x-user-id': 'admin-01',
        'x-user-role': 'administrator',
      },
    });
    expect(retryRes.status).toBe(200);
    const retryJson = (await retryRes.json()) as any;
    expect(retryJson.status).toBe('pending');
  });
});
