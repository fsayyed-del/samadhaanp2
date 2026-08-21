import { describe, it, expect } from 'vitest';
import { ArtCentreSurveyV1_1 } from '../art-centre-mental-health-v1-1';
import canonicalFixtureV1_1 from '../canonical-survey-schema-v1-1.fixture.json';
import { validateFormConsistency } from '../../validator';
import { validateQuestion, validateForm, applyExclusivity } from '../../evaluator';

describe('Authoritative ART Centre Mental Health Survey — Version 1.1.0 Parity Suite', () => {
  // Snapshot Test: Schema matches approved v1.1.0 canonical JSON fixture 1:1
  it('T-110-000 [Snapshot]: Form schema matches approved canonical v1.1.0 fixture exactly', () => {
    expect(JSON.parse(JSON.stringify(ArtCentreSurveyV1_1))).toEqual(canonicalFixtureV1_1);
  });

  it('Schema Consistency: passes form schema structural rules', () => {
    const errors = validateFormConsistency(ArtCentreSurveyV1_1);
    expect(errors).toEqual([]);
  });

  // Text Simplification verification: All multi-select fields use "You may select more than one option"
  it('Text Simplification: All multi-select questions contain "You may select more than one option"', () => {
    const multiQuestionIds = [
      'q6_conditions',
      'q7_specialised_support',
      'q8_vulnerable_groups',
      'q9_care_journey_points',
      'q11_identification_approaches',
      'q12_screening_tools',
      'q17_referral_destinations',
    ];

    for (const sec of ArtCentreSurveyV1_1.sections) {
      for (const q of sec.questions) {
        if (multiQuestionIds.includes(q.id)) {
          expect(q.label).toContain('You may select more than one option');
          expect(q.label).not.toContain('Select all that apply');
        }
      }
    }
  });

  // Q5 Prevalence: Mutually-exclusive approved bands
  it('Q5 Prevalence: Uses approved mutually-exclusive bands and excludes old percentage labels', () => {
    const sec2 = ArtCentreSurveyV1_1.sections.find((s) => s.id === 'section_2_needs_burden')!;
    const q5 = sec2.questions.find((q) => q.id === 'q5_prevalence')!;

    expect(q5.options?.map((o) => o.id)).toEqual([
      'very_common',
      'common',
      'uncommon',
      'rare',
      'unable_to_estimate',
    ]);

    expect(q5.options?.find((o) => o.id === 'very_common')?.label).toBe('Very common (More than 25%)');
    expect(q5.options?.find((o) => o.id === 'common')?.label).toBe('Common (6–25%)');
    expect(q5.options?.find((o) => o.id === 'uncommon')?.label).toBe('Uncommon (1–5%)');
    expect(q5.options?.find((o) => o.id === 'rare')?.label).toBe('Rare (Less than 1%)');
    expect(q5.options?.find((o) => o.id === 'unable_to_estimate')?.label).toBe('Unable to estimate');

    // Validates choice
    expect(validateQuestion(q5, 'very_common')).toEqual([]);
    expect(validateQuestion(q5, undefined).length).toBeGreaterThan(0);
  });

  // Q10 Impact Matrix: 6 rows, 4 options
  it('Q10 Impact Matrix: Has 6 rows and exactly 4 allowed option columns', () => {
    const sec3 = ArtCentreSurveyV1_1.sections.find((s) => s.id === 'section_3_treatment_impact')!;
    const q10 = sec3.questions.find((q) => q.id === 'q10_impact_matrix')!;

    expect(q10.matrix?.rows.length).toBe(6);
    expect(q10.matrix?.columns.map((c) => c.id)).toEqual([
      'col_no_impact',
      'col_moderate_impact',
      'col_major_impact',
      'col_dont_know',
    ]);
    expect(q10.matrix?.columns.map((c) => c.label)).toEqual([
      'No impact',
      'Moderate impact',
      'Major impact',
      'I don’t know',
    ]);

    const completeMatrix = {
      row_adherence: 'col_no_impact',
      row_retention: 'col_moderate_impact',
      row_timely_initiation: 'col_major_impact',
      row_appointment_attendance: 'col_dont_know',
      row_viral_suppression: 'col_major_impact',
      row_quality_of_life: 'col_moderate_impact',
    };
    expect(validateQuestion(q10, completeMatrix)).toEqual([]);
  });

  // Q11 Identification Approaches: 5 simplified options with merged Doctor/Counsellor
  it('Q11 Identification Approaches: Contains merged Doctor/Counsellor and 5 approved options', () => {
    const sec4 = ArtCentreSurveyV1_1.sections.find((s) => s.id === 'section_4_identification_screening')!;
    const q11 = sec4.questions.find((q) => q.id === 'q11_identification_approaches')!;

    expect(q11.options?.map((o) => o.id)).toEqual([
      'assessment_by_doctor_or_counsellor',
      'structured_screening_tool',
      'client_self_report_unsolicited',
      'no_routine_or_standardised_approach',
      'other',
    ]);
    expect(q11.options?.[0]?.label).toBe('Assessment by Doctor/Counsellor');
    expect(validateQuestion(q11, ['assessment_by_doctor_or_counsellor'])).toEqual([]);
  });

  // Q13 Confidence Matrix: 3 rows, 3 options
  it('Q13 Confidence Matrix: Has 3 rows and exactly 3 allowed option columns', () => {
    const sec4 = ArtCentreSurveyV1_1.sections.find((s) => s.id === 'section_4_identification_screening')!;
    const q13 = sec4.questions.find((q) => q.id === 'q13_confidence_matrix')!;

    expect(q13.matrix?.rows.length).toBe(3);
    expect(q13.matrix?.columns.map((c) => c.id)).toEqual([
      'col_not_at_all_confident',
      'col_very_confident',
      'col_dont_know',
    ]);
    expect(q13.matrix?.columns.map((c) => c.label)).toEqual([
      'Not at all confident',
      'Very confident',
      'I don’t know',
    ]);

    const completeConfidence = {
      row_recognising_common: 'col_not_at_all_confident',
      row_identifying_suicide_risk: 'col_very_confident',
      row_triaging_specialist: 'col_dont_know',
    };
    expect(validateQuestion(q13, completeConfidence)).toEqual([]);
  });

  // Q14 Service Adequacy: 4 options
  it('Q14 Service Adequacy: Uses exactly 4 approved options', () => {
    const sec5 = ArtCentreSurveyV1_1.sections.find((s) => s.id === 'section_5_services_referrals')!;
    const q14 = sec5.questions.find((q) => q.id === 'q14_service_adequacy')!;

    expect(q14.options?.map((o) => o.id)).toEqual([
      'adequate',
      'inadequate',
      'no_services_available',
      'dont_know',
    ]);
    expect(q14.options?.map((o) => o.label)).toEqual([
      'Adequate',
      'Inadequate',
      'No mental health services available',
      'I don’t know',
    ]);
  });

  // Section 6 Recommendations: Single optional open-text recommendation
  it('Section 6 Recommendations: Single recommendation is optional, not mandatory', () => {
    const sec6 = ArtCentreSurveyV1_1.sections.find((s) => s.id === 'section_6_recommendations')!;
    expect(sec6.questions.length).toBe(1);

    const q19 = sec6.questions[0]!;
    expect(q19.id).toBe('q19_recommendation');
    expect(q19.label).toBe('Recommendation');
    expect(q19.required).toBe(false);

    // Empty/undefined passes validation because it is optional
    expect(validateQuestion(q19, undefined)).toEqual([]);
    expect(validateQuestion(q19, '')).toEqual([]);
    expect(validateQuestion(q19, 'Strengthen tele-counselling linkages.')).toEqual([]);
  });

  // Full end-to-end v1.1.0 validation without recommendations (optional)
  it('Validates a complete, valid v1.1.0 survey response end-to-end without recommendations', () => {
    const validAnswers: Record<string, any> = {
      consent: 'agree',
      q1_state: 'state_ka',
      q2_district: 'dist_bangalore',
      q3_art_centre: 'Bowring & Lady Curzon Hospital ART Centre',
      q4_role: 'smo_mo',
      q5_prevalence: 'very_common',
      q6_conditions: ['depression', 'anxiety_panic'],
      q7_specialised_support: ['depression'],
      q8_vulnerable_groups: ['adolescents_young_adults', 'women'],
      q9_care_journey_points: ['at_after_hiv_diagnosis'],
      q10_impact_matrix: {
        row_adherence: 'col_major_impact',
        row_retention: 'col_moderate_impact',
        row_timely_initiation: 'col_no_impact',
        row_appointment_attendance: 'col_major_impact',
        row_viral_suppression: 'col_major_impact',
        row_quality_of_life: 'col_dont_know',
      },
      q11_identification_approaches: ['assessment_by_doctor_or_counsellor'],
      q12_screening_tools: ['phq_9'],
      q13_confidence_matrix: {
        row_recognising_common: 'col_very_confident',
        row_identifying_suicide_risk: 'col_not_at_all_confident',
        row_triaging_specialist: 'col_dont_know',
      },
      q14_service_adequacy: 'adequate',
      q15_referral_pathways: 'formal_documented_pathway',
      q16_feedback_frequency: 'routinely_received',
      q17_referral_destinations: ['dmhp_services'],
      // q19_recommendation omitted (optional)
    };

    const errors = validateForm(ArtCentreSurveyV1_1.sections, validAnswers, {});
    expect(errors.size).toBe(0);
  });
});
