import { describe, it, expect } from 'vitest';
import { SubmissionReportingMapper } from '../mapper';
import type { CreateSubmissionRequest } from '@aff/contracts';

describe('SubmissionReportingMapper (Authoritative Questionnaire)', () => {
  const sampleSubmission: CreateSubmissionRequest = {
    submissionId: 'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f',
    formVersion: '1.0.0',
    lookupDatasetVersion: '2026.1.0',
    clientSubmittedAt: '2026-08-20T10:00:00.000Z',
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
    otherSpecifyValues: {
      q4_role: undefined,
    },
  };

  it('maps submission into flat reporting row', () => {
    const flat = SubmissionReportingMapper.mapToFlatRow(
      sampleSubmission,
      '2026-08-20T10:00:05.000Z',
    );

    expect(flat.submissionId).toBe(sampleSubmission.submissionId);
    expect(flat.state).toBe('state_mh');
    expect(flat.q5Prevalence).toBe('moderately_common');
    expect(flat.q6Conditions).toBe('depression, anxiety_panic, alcohol_substance_disorders');
    expect(flat.q7SpecialisedSupport).toBe('depression');
    expect(flat.q10AdherenceImpact).toBe('col_major_impact');
    expect(flat.q10ViralSuppressionImpact).toBe('col_very_major_impact');
    expect(flat.q13RecognisingCommonConfidence).toBe('col_very_confident');
    expect(flat.q18PrimaryDestination).toBe('dmhp_services');
    expect(flat.q19Recommendation1).toBe(
      'Integrate PHQ-2 screening into routine monthly ART dispensing.',
    );
  });

  it('maps submission into normalized long answer rows', () => {
    const longRows = SubmissionReportingMapper.mapToLongRows(sampleSubmission);
    expect(longRows.length).toBeGreaterThan(15);

    const q10Row = longRows.find(
      (r) => r.questionId === 'q10_impact_matrix' && r.matrixRowCode === 'row_viral_suppression',
    );
    expect(q10Row).toBeDefined();
    expect(q10Row?.answerCode).toBe('col_very_major_impact');

    const q13Row = longRows.find(
      (r) =>
        r.questionId === 'q13_confidence_matrix' &&
        r.matrixRowCode === 'row_identifying_suicide_risk',
    );
    expect(q13Row).toBeDefined();
    expect(q13Row?.answerCode).toBe('col_moderately_confident');
  });
});
