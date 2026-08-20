import './setup';
import { describe, it, expect, beforeEach } from 'vitest';
import { db } from '../db/database';
import { DraftService } from '../drafts/draft-service';
import { SubmissionService } from '../sync/submission-service';
import { ArtCentreSurveyV1 } from '@aff/form-schema';

describe('Offline E2E & Staging Verification (Authoritative Survey)', () => {
  beforeEach(async () => {
    await db.drafts.clear();
    await db.submissionQueue.clear();
    await db.syncEvents.clear();
  });

  // Test 7: Installed PWA works in airplane mode / offline
  it('7. Offline Operation: Can create and autosave draft without network', async () => {
    const draft = await DraftService.createDraft(
      ArtCentreSurveyV1.formId,
      ArtCentreSurveyV1.version,
      '2026.1.0',
    );

    expect(draft.localId).toBeDefined();
    expect(draft.answers).toEqual({});

    // Update answers offline
    draft.answers = {
      consent: 'agree',
      q1_state: 'state_mh',
      q2_district: 'dist_mumbai',
      q3_art_centre: 'artc_kem_mumbai',
      q4_role: 'counsellor',
    };

    await DraftService.saveDraft(draft);

    const saved = await DraftService.getDraft(draft.localId);
    expect(saved).toBeDefined();
    expect(saved?.answers['q4_role']).toBe('counsellor');
  });

  // Test 8: Draft survives restart / reload
  it('8. Persistence: Draft state survives app restart and reloads completely', async () => {
    const draft = await DraftService.createDraft(
      ArtCentreSurveyV1.formId,
      ArtCentreSurveyV1.version,
      '2026.1.0',
    );

    draft.answers = {
      consent: 'agree',
      q5_prevalence: 'moderately_common',
      q6_conditions: ['depression', 'anxiety_panic'],
      q7_specialised_support: ['depression'],
      q10_impact_matrix: {
        row_adherence: 'col_major_impact',
        row_retention: 'col_moderate_impact',
      },
    };
    draft.otherSpecifyValues = {
      q4_role: 'Senior Psychiatric Social Worker',
    };
    draft.currentSectionIndex = 3;

    await DraftService.saveDraft(draft);

    // Simulate app restart / new session loading from IndexedDB
    const retrieved = await DraftService.getDraft(draft.localId);
    expect(retrieved).toBeDefined();
    expect(retrieved?.answers['q7_specialised_support']).toEqual(['depression']);
    expect(retrieved?.answers['q10_impact_matrix']).toEqual({
      row_adherence: 'col_major_impact',
      row_retention: 'col_moderate_impact',
    });
    expect(retrieved?.otherSpecifyValues?.['q4_role']).toBe('Senior Psychiatric Social Worker');
    expect(retrieved?.currentSectionIndex).toBe(3);
  });

  // Test 9 & 10: Offline submission queues exactly once and converts draft to immutable outbox item
  it('9 & 10. Outbox & Sync: Submitting while offline queues draft into immutable outbox with UUIDs', async () => {
    const draft = await DraftService.createDraft(
      ArtCentreSurveyV1.formId,
      ArtCentreSurveyV1.version,
      '2026.1.0',
    );

    draft.answers = {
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

    const queueResult = await SubmissionService.queueDraftForSubmission(draft, ArtCentreSurveyV1);
    expect(queueResult.success).toBe(true);
    expect(queueResult.item).toBeDefined();
    expect(queueResult.item?.status).toBe('ready_to_sync');
    expect(queueResult.item?.submissionId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );

    // Verify draft was deleted upon queueing to avoid duplicate editing
    const draftAfterSubmit = await DraftService.getDraft(draft.localId);
    expect(draftAfterSubmit).toBeUndefined();

    // Verify queue item exists in IndexedDB outbox
    const queueItems = await SubmissionService.getPendingSubmissions();
    expect(queueItems.length).toBe(1);
    expect(queueItems[0]?.submissionId).toBe(queueResult.item?.submissionId);
  });
});
