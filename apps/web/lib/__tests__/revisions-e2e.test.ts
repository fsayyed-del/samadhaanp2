import { describe, it, expect, beforeEach } from 'bun:test';
import 'fake-indexeddb/auto';
import { db } from '../db/database';
import { SubmissionService } from '../sync/submission-service';
import { ArtCentreSurveyV1 } from '@aff/form-schema';
import type { DraftRecord } from '@aff/form-schema';

describe('Submission Revision & Offline Edit Suite', () => {
  beforeEach(async () => {
    await db.drafts.clear();
    await db.submissionQueue.clear();
    await db.submissionRevisions.clear();
    await db.syncEvents.clear();
  });

  const validSurveyAnswers = {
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
    q19_rec1: 'Mandatory clinical psychology modules for all ART staff',
    q19_rec2: 'Implement digitized PHQ-9 into regular quarterly checkups',
    q19_rec3: 'Establish formal psychiatric telemedicine consultation desk',
  };

  it('1. Editing a synced submission creates a new revision without duplicate submission_id', async () => {
    // 1. Initial submission
    const draft: DraftRecord = {
      localId: 'draft-initial-1',
      formId: ArtCentreSurveyV1.formId,
      formVersion: ArtCentreSurveyV1.version,
      lookupDatasetVersion: '2026.1.0',
      answers: { ...validSurveyAnswers },
      otherSpecifyValues: {},
      currentSectionIndex: 0,
      completedSectionIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const initialResult = await SubmissionService.queueDraftForSubmission(draft, ArtCentreSurveyV1, 'user-enum-1');
    expect(initialResult.success).toBe(true);
    const initialItem = initialResult.item!;
    const originalSubmissionId = initialItem.submissionId;

    // Simulate backend sync
    await SubmissionService.updateStatus(initialItem.localId, {
      status: 'synced',
      serverAcceptedAt: new Date().toISOString(),
    });

    let queue = await SubmissionService.listQueue();
    expect(queue.length).toBe(1);
    expect(queue[0].submissionId).toBe(originalSubmissionId);
    expect(queue[0].revisionNumber).toBe(1);

    // 2. Perform Amendment
    const amendedDraft: DraftRecord = {
      localId: initialItem.localId,
      formId: ArtCentreSurveyV1.formId,
      formVersion: ArtCentreSurveyV1.version,
      lookupDatasetVersion: '2026.1.0',
      answers: {
        ...validSurveyAnswers,
        q5_prevalence: 'extremely_common', // Modified answer
      },
      otherSpecifyValues: {},
      currentSectionIndex: 0,
      completedSectionIds: [],
      createdAt: initialItem.createdAt,
      updatedAt: new Date().toISOString(),
    };

    const editResult = await SubmissionService.queueAmendmentForSubmission(
      originalSubmissionId,
      amendedDraft,
      ArtCentreSurveyV1,
      'Corrected prevalence estimate after reviewing register',
      'user-enum-1',
    );

    expect(editResult.success).toBe(true);
    expect(editResult.item).toBeDefined();
    expect(editResult.item!.submissionId).toBe(originalSubmissionId); // Stable UUID
    expect(editResult.item!.revisionNumber).toBe(2); // Incremented revision
    expect(editResult.item!.status).toBe('ready_to_sync');

    // Verify queue contains exactly 1 row (NO duplicate submissions created)
    queue = await SubmissionService.listQueue();
    expect(queue.length).toBe(1);
    expect(queue[0].submissionId).toBe(originalSubmissionId);
    expect(queue[0].revisionNumber).toBe(2);
    expect((queue[0].payload as any).q5_prevalence).toBe('extremely_common');

    // Verify historical snapshots stored in submissionRevisions table
    const revisions = await SubmissionService.getRevisions(originalSubmissionId);
    expect(revisions.length).toBe(2);
    expect(revisions[0].revisionNumber).toBe(1);
    expect(revisions[1].revisionNumber).toBe(2);
    expect(revisions[1].editReason).toBe('Corrected prevalence estimate after reviewing register');
  });

  it('2. Enforces mandatory reason for edit when saving amendments', async () => {
    const draft: DraftRecord = {
      localId: 'draft-initial-2',
      formId: ArtCentreSurveyV1.formId,
      formVersion: ArtCentreSurveyV1.version,
      lookupDatasetVersion: '2026.1.0',
      answers: { ...validSurveyAnswers },
      otherSpecifyValues: {},
      currentSectionIndex: 0,
      completedSectionIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const initialResult = await SubmissionService.queueDraftForSubmission(draft, ArtCentreSurveyV1);
    expect(initialResult.success).toBe(true);
    const submissionId = initialResult.item!.submissionId;

    // Attempt amendment with empty edit reason
    const emptyReasonResult = await SubmissionService.queueAmendmentForSubmission(
      submissionId,
      draft,
      ArtCentreSurveyV1,
      '  ', // Empty
    );

    expect(emptyReasonResult.success).toBe(false);
    expect(emptyReasonResult.errors?.has('editReason')).toBe(true);
  });
});
