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

describe('Fastify API - Submissions & RBAC Edit Suite', () => {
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
    q19_rec1: 'Integrate PHQ-2 screening into routine monthly ART dispensing.',
    q19_rec2: 'Provide periodic refresher training on suicide risk assessment for counsellors.',
    q19_rec3: 'Establish formal counter-referral protocols with District Mental Health Programmes.',
  };

  it('1. Enumerator cannot edit another enumerator submission (403 Forbidden)', async () => {
    const submissionId = '11111111-1111-4111-8111-111111111111';

    // Seed initial submission created by user-enum-1
    await DatabaseClient.executeSubmissionTransaction('user-enum-1', {
      submissionId,
      idempotencyKey: 'idem-initial-1',
      formId: ArtCentreSurveyV1.formId,
      formVersion: ArtCentreSurveyV1.version,
      lookupDatasetVersion: '2026.1.0',
      answers: validAnswers,
      clientSubmittedAt: new Date().toISOString(),
    });

    // user-enum-2 attempts to amend user-enum-1's submission
    const res = await fetch(`${baseUrl}/v1/submissions/${submissionId}/revisions`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt('user-enum-2', ['enumerator'])}`,
      },
      body: JSON.stringify({
        submissionId,
        idempotencyKey: 'idem-rev-2-unauthorized',
        revisionNumber: 2,
        editReason: 'Attempted edit by another enumerator',
        answers: validAnswers,
        clientEditedAt: new Date().toISOString(),
      }),
    });

    expect(res.status).toBe(403);
    const body = (await res.json()) as any;
    expect(body.error).toBe('Forbidden');
    expect(body.message).toContain('Enumerators may only edit their own submissions');
  });

  it('2. Enumerator can edit their own submission (200 OK with Revision 2)', async () => {
    const submissionId = '22222222-2222-4222-8222-222222222222';

    await DatabaseClient.executeSubmissionTransaction('user-enum-1', {
      submissionId,
      idempotencyKey: 'idem-initial-2',
      formId: ArtCentreSurveyV1.formId,
      formVersion: ArtCentreSurveyV1.version,
      lookupDatasetVersion: '2026.1.0',
      answers: validAnswers,
      clientSubmittedAt: new Date().toISOString(),
    });

    const res = await fetch(`${baseUrl}/v1/submissions/${submissionId}/revisions`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt('user-enum-1', ['enumerator'])}`,
      },
      body: JSON.stringify({
        submissionId,
        idempotencyKey: 'idem-rev-2-authorized',
        revisionNumber: 2,
        editReason: 'Corrected monthly patient volume',
        answers: {
          ...validAnswers,
          q5_prevalence: 'extremely_common',
        },
        clientEditedAt: new Date().toISOString(),
      }),
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.status).toBe('amended');
    expect(body.revisionNumber).toBe(2);

    // Verify submission record updated
    const updated = await DatabaseClient.getSubmission(submissionId);
    expect(updated?.currentRevisionNumber).toBe(2);
    expect(updated?.answers['q5_prevalence']).toBe('extremely_common');
    expect(updated?.lastEditReason).toBe('Corrected monthly patient volume');

    // Verify audit event written
    const audits = await DatabaseClient.listAuditEvents();
    const amendAudit = audits.find((a) => a.action === 'submission_amended');
    expect(amendAudit).toBeDefined();
    expect(amendAudit?.resourceId).toBe(submissionId);
    expect(amendAudit?.metadata?.newRevision).toBe(2);
  });

  it('3. Supervisor or Administrator can edit any submission (200 OK)', async () => {
    const submissionId = '33333333-3333-4333-8333-333333333333';

    await DatabaseClient.executeSubmissionTransaction('user-enum-1', {
      submissionId,
      idempotencyKey: 'idem-initial-3',
      formId: ArtCentreSurveyV1.formId,
      formVersion: ArtCentreSurveyV1.version,
      lookupDatasetVersion: '2026.1.0',
      answers: validAnswers,
      clientSubmittedAt: new Date().toISOString(),
    });

    const res = await fetch(`${baseUrl}/v1/submissions/${submissionId}/revisions`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt('user-supervisor-99', ['supervisor'])}`,
      },
      body: JSON.stringify({
        submissionId,
        idempotencyKey: 'idem-supervisor-rev-2',
        revisionNumber: 2,
        editReason: 'Supervisor verified and approved clinical data correction',
        answers: validAnswers,
        clientEditedAt: new Date().toISOString(),
      }),
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.status).toBe('amended');
    expect(body.revisionNumber).toBe(2);
  });
});
