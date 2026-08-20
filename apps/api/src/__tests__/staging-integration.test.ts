import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import { GoogleSheetsAdapter } from '../../../worker/src/sheets-adapter';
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

describe('Staging Real Integration Verification (AFF Controlled Flow)', () => {
  let app: FastifyInstance;
  let baseUrl: string;

  beforeAll(async () => {
    app = buildServer();
    const address = await app.listen({ port: 0, host: '127.0.0.1' });
    baseUrl = address;
    DatabaseClient.resetTestData();
  });

  afterAll(async () => {
    await app.close();
  });

  const testSubmissionId = 'e7d56e43-1234-4567-89ab-cdef01234567';
  const testIdempotencyKey = 'idem-stag-001a-key-uuid-1';
  const testUserId = 'enumerator-staging-user-01';

  const approvedTestAnswers = {
    consent: 'agree',
    q1_state: 'state_mh',
    q2_district: 'dist_mumbai',
    q3_art_centre: 'KEM Hospital ART Centre, Parel',
    q4_role: 'doctor',
    q5_prevalence: 'moderately_common',
    q6_conditions: ['depression', 'anxiety_panic'],
    q7_specialised_support: ['depression'],
    q8_vulnerable_groups: ['adolescents_young_adults'],
    q9_care_journey_points: ['art_initiation_early_phase'],
    q10_impact_matrix: {
      row_adherence: 'col_major_impact',
      row_retention: 'col_moderate_impact',
      row_timely_initiation: 'col_slight_impact',
      row_appointment_attendance: 'col_major_impact',
      row_viral_suppression: 'col_very_major_impact',
      row_quality_of_life: 'col_very_major_impact',
    },
    q11_identification_approaches: ['routine_clinical_enquiry_doctor'],
    q12_screening_tools: ['phq_2', 'phq_9'],
    q13_confidence_matrix: {
      row_recognising_common: 'col_very_confident',
      row_identifying_suicide_risk: 'col_moderately_confident',
      row_triaging_specialist: 'col_slightly_confident',
    },
    q14_service_adequacy: 'adequate',
    q15_referral_pathways: 'formal_documented_pathway',
    q16_feedback_frequency: 'sometimes_received',
    q17_referral_destinations: ['dmhp_services'],
    q18_primary_destination: 'dmhp_services',
    q19_rec1: 'Staging Rec 1: Clinical screening protocol at triage',
    q19_rec2: 'Staging Rec 2: Continuous training on suicide triage',
    q19_rec3: 'Staging Rec 3: Strengthen bi-directional feedback',
  };

  it('1. New Submission Test: Creates exactly 1 canonical submission & 1 export job', async () => {
    const payload = {
      submissionId: testSubmissionId,
      idempotencyKey: testIdempotencyKey,
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.2.0',
      answers: approvedTestAnswers,
      clientSubmittedAt: new Date().toISOString(),
      revisionNumber: 1,
    };

    const res = await fetch(`${baseUrl}/v1/submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt(testUserId, ['enumerator'])}`,
      },
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(201);
    const body = (await res.json()) as any;
    expect(body.submissionId).toBe(testSubmissionId);
    expect(body.status).toBe('accepted');
    expect(body.revisionNumber).toBe(1);

    // Verify 1 canonical submission in database
    const submissions = DatabaseClient.getSubmissions();
    expect(submissions.length).toBe(1);
    expect(submissions[0].submissionId).toBe(testSubmissionId);
    expect(submissions[0].currentRevisionNumber).toBe(1);

    // Verify 1 export outbox job
    const jobs = DatabaseClient.getExportJobs();
    expect(jobs.length).toBe(1);
    expect(jobs[0].submissionId).toBe(testSubmissionId);

    // Execute Worker Sheets Export (Rev 1)
    const exportResult = await GoogleSheetsAdapter.exportSubmission(payload, body.serverAcceptedAt);
    expect(exportResult.success).toBe(true);
    expect(exportResult.action).toBe('created');
    expect(exportResult.rowNumber).toBeDefined();
  });

  it('2. Edit / Revision Test: Preserves submission_id, increments revision_number, updates row in-place', async () => {
    const amendedAnswers = {
      ...approvedTestAnswers,
      q18_primary_destination: 'tele_mental_health_service',
      q19_rec1: 'Staging Rec 1 (Amended): Dedicated Tele-MANAS linkage at pharmacy',
    };

    const editPayload = {
      submissionId: testSubmissionId,
      idempotencyKey: 'idem-stag-edit-rev2-key',
      revisionNumber: 2,
      editReason: 'Corrected primary mental health referral destination to Tele-MANAS after counsellor logbook verification',
      answers: amendedAnswers,
      clientEditedAt: new Date().toISOString(),
    };

    const res = await fetch(`${baseUrl}/v1/submissions/${testSubmissionId}/amend`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${makeMockJwt(testUserId, ['enumerator'])}`,
      },
      body: JSON.stringify(editPayload),
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(body.submissionId).toBe(testSubmissionId); // Stable ID invariant
    expect(body.revisionNumber).toBe(2); // Revision incremented

    // Invariant: Exactly 1 current submission row maintained in primary table
    const stored = DatabaseClient.getSubmissions();
    expect(stored.length).toBe(1);
    expect(stored[0].submissionId).toBe(testSubmissionId);
    expect(stored[0].currentRevisionNumber).toBe(2);

    // Invariant: Historical revision records saved in revisions table (Rev 1 and Rev 2 snapshots)
    const revisions = await DatabaseClient.getRevisions(testSubmissionId);
    expect(revisions.length).toBe(2);
    expect(revisions[1].revisionNumber).toBe(2);
    expect(revisions[1].editReason).toContain('Tele-MANAS');

    // Execute Worker Sheets Export (Rev 2)
    const exportResult = await GoogleSheetsAdapter.exportSubmission(
      {
        submissionId: testSubmissionId,
        idempotencyKey: 'idem-stag-edit-rev2-key',
        formId: 'art-centre-mental-health',
        formVersion: '1.0.0',
        lookupDatasetVersion: '2026.2.0',
        answers: amendedAnswers,
        clientSubmittedAt: editPayload.clientEditedAt,
        revisionNumber: 2,
        editReason: editPayload.editReason,
      },
      new Date().toISOString(),
    );

    expect(exportResult.success).toBe(true);
    expect(exportResult.action).toBe('updated');
  });

  it('3. Idempotency & Outbox Retry Invariant: Duplicate webhook calls produce 0 duplicate records', async () => {
    // Retry identical revision 2
    const exportResult = await GoogleSheetsAdapter.exportSubmission(
      {
        submissionId: testSubmissionId,
        idempotencyKey: 'idem-stag-edit-rev2-key',
        formId: 'art-centre-mental-health',
        formVersion: '1.0.0',
        lookupDatasetVersion: '2026.2.0',
        answers: approvedTestAnswers,
        clientSubmittedAt: new Date().toISOString(),
        revisionNumber: 2,
        editReason: 'Re-delivery retry',
      },
      new Date().toISOString(),
    );

    expect(exportResult.success).toBe(true);

    // Total stored submissions remains strictly 1
    const stored = DatabaseClient.getSubmissions();
    expect(stored.length).toBe(1);
    expect(stored[0].submissionId).toBe(testSubmissionId);
  });
});
