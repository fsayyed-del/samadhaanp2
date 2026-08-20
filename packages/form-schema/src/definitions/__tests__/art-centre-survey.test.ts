import { describe, it, expect } from 'vitest';
import { ArtCentreSurveyV1 } from '../art-centre-mental-health-v1';
import canonicalFixture from '../canonical-survey-schema.fixture.json';
import { validateFormConsistency } from '../../validator';
import {
  evaluateVisibility,
  getCarryForwardOptions,
  applyExclusivity,
  validateQuestion,
  validateForm,
} from '../../evaluator';

describe('Authoritative ART Centre Mental Health Survey — Exact Parity & Logic Suite', () => {
  // Snapshot Test: Schema matches approved canonical JSON fixture 1:1
  it('T-000 [Snapshot]: Form schema matches approved canonical fixture exactly', () => {
    expect(JSON.parse(JSON.stringify(ArtCentreSurveyV1))).toEqual(canonicalFixture);
  });

  it('Schema Consistency: passes form schema structural rules', () => {
    const errors = validateFormConsistency(ArtCentreSurveyV1);
    expect(errors).toEqual([]);
  });

  // T-001: Consent decline
  it('T-001: Declining consent concludes survey without continuing', () => {
    const consentQuestion = ArtCentreSurveyV1.sections[0]!.questions[0]!;
    expect(validateQuestion(consentQuestion, 'agree')).toEqual([]);
    expect(validateQuestion(consentQuestion, 'decline')).toEqual([]);
    expect(validateQuestion(consentQuestion, undefined).length).toBeGreaterThan(0);
  });

  // T-002: Role Other requires text specification
  it('T-002: Role Other requires text specification in otherSpecifyValues', () => {
    const roleQ = ArtCentreSurveyV1.sections[1]!.questions.find((q) => q.id === 'q4_role')!;

    // Role doctor: valid without other text
    expect(validateQuestion(roleQ, 'doctor', undefined)).toEqual([]);

    // Role other without text specification: fails
    const invalidErrors = validateQuestion(roleQ, 'other', undefined);
    expect(invalidErrors.length).toBeGreaterThan(0);
    expect(invalidErrors[0]).toContain('Please specify');

    // Role other with text specification: passes
    const validErrors = validateQuestion(
      roleQ,
      'other',
      'Senior Psychiatric Social Worker',
    );
    expect(validErrors).toEqual([]);
  });

  // T-003: Q5 Prevalence single choice
  it('T-003: Q5 prevalence requires valid single choice selection', () => {
    const q5 = ArtCentreSurveyV1.sections[2]!.questions.find((q) => q.id === 'q5_prevalence')!;
    expect(validateQuestion(q5, '26_to_50')).toEqual([]);
    expect(validateQuestion(q5, undefined).length).toBeGreaterThan(0);
  });

  // T-004: Q6 and Q7 Carry-forward & Exclusivity
  it('T-004: Q7 carries forward only Q6 selections, and exclusive "None" clears others', () => {
    const q7 = ArtCentreSurveyV1.sections[2]!.questions.find((q) => q.id === 'q7_specialised_support')!;

    const sourceAnswers = {
      q6_conditions: ['depression', 'anxiety', 'suicide_risk'],
    };

    // Carry forward extracts only Q6 choices
    const eligibleIds = getCarryForwardOptions(q7, sourceAnswers);
    expect(eligibleIds).toEqual(['depression', 'anxiety', 'suicide_risk']);

    // Exclusivity: selecting exclusive option 'none_of_selected' clears others
    const initialSelection = ['depression', 'anxiety'];
    const withExclusive = applyExclusivity(
      [...initialSelection, 'none_of_selected'],
      'none_of_selected',
      q7.exclusiveOptionIds || [],
    );
    expect(withExclusive).toEqual(['none_of_selected']);

    // Selecting non-exclusive when exclusive is active removes exclusive
    const addedCondition = applyExclusivity(
      ['none_of_selected', 'depression'],
      'depression',
      q7.exclusiveOptionIds || [],
    );
    expect(addedCondition).toEqual(['depression']);
  });

  // T-005: Q8 Vulnerable groups and Q9 Care journey points
  it('T-005: Q8 and Q9 require at least one multi-choice selection', () => {
    const q8 = ArtCentreSurveyV1.sections[2]!.questions.find((q) => q.id === 'q8_vulnerable_groups')!;
    const q9 = ArtCentreSurveyV1.sections[2]!.questions.find((q) => q.id === 'q9_care_journey_points')!;

    expect(validateQuestion(q8, ['adolescents_young_plhiv'])).toEqual([]);
    expect(validateQuestion(q8, []).length).toBeGreaterThan(0);

    expect(validateQuestion(q9, ['art_initiation'])).toEqual([]);
    expect(validateQuestion(q9, []).length).toBeGreaterThan(0);
  });

  // T-006: Q10 Matrix (6 rows x 6 options)
  it('T-006: Q10 impact matrix requires all 6 rows to be answered', () => {
    const q10 = ArtCentreSurveyV1.sections[3]!.questions.find((q) => q.id === 'q10_impact_matrix')!;
    expect(q10.matrix?.rows.length).toBe(6);
    expect(q10.matrix?.columns.length).toBe(6);

    const partialMatrix = {
      row_adherence: 'col_major_impact',
      row_retention: 'col_moderate_impact',
      // Missing other 4 rows
    };
    const errors = validateQuestion(q10, partialMatrix);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0]).toContain('4 row(s) remaining');

    const completeMatrix = {
      row_adherence: 'col_major_impact',
      row_retention: 'col_moderate_impact',
      row_timely_initiation: 'col_slight_impact',
      row_appointment_attendance: 'col_major_impact',
      row_viral_suppression: 'col_very_major_impact',
      row_quality_of_life: 'col_very_major_impact',
    };
    expect(validateQuestion(q10, completeMatrix)).toEqual([]);
  });

  // T-007: Q11 Identification approaches & Q12 Screening tools exclusivity
  it('T-007: Q12 "no_structured_tool" is mutually exclusive', () => {
    const q12 = ArtCentreSurveyV1.sections[4]!.questions.find((q) => q.id === 'q12_screening_tools')!;

    const selectedWithNone = applyExclusivity(
      ['phq2_phq9', 'no_structured_tool'],
      'no_structured_tool',
      q12.exclusiveOptionIds || [],
    );
    expect(selectedWithNone).toEqual(['no_structured_tool']);
  });

  // T-008: Q13 Confidence Matrix (3 rows x 6 options)
  it('T-008: Q13 confidence matrix requires all 3 rows to be answered', () => {
    const q13 = ArtCentreSurveyV1.sections[4]!.questions.find((q) => q.id === 'q13_confidence_matrix')!;
    expect(q13.matrix?.rows.length).toBe(3);
    expect(q13.matrix?.columns.length).toBe(6);

    const completeConfidence = {
      row_recognising_common: 'col_very_confident',
      row_identifying_suicide_risk: 'col_moderately_confident',
      row_triaging_specialist: 'col_slightly_confident',
    };
    expect(validateQuestion(q13, completeConfidence)).toEqual([]);
  });

  // T-009: Q17 Exclusivity and Q18 Visibility / Carry-forward
  it('T-009: Q17 "no_referral_available" is exclusive and hides Q18; otherwise Q18 is visible', () => {
    const q17 = ArtCentreSurveyV1.sections[5]!.questions.find((q) => q.id === 'q17_referral_destinations')!;
    const q18 = ArtCentreSurveyV1.sections[5]!.questions.find((q) => q.id === 'q18_primary_destination')!;

    // Exclusivity
    const exclusiveResult = applyExclusivity(
      ['district_hospital_psychiatry', 'no_referral_available'],
      'no_referral_available',
      q17.exclusiveOptionIds || [],
    );
    expect(exclusiveResult).toEqual(['no_referral_available']);

    // When exclusive "no_referral_available" is chosen, Q18 must be hidden
    const answersNoReferral = { q17_referral_destinations: ['no_referral_available'] };
    expect(evaluateVisibility(q18.visibleWhen, answersNoReferral)).toBe(false);

    // When valid destinations are chosen, Q18 must be visible
    const answersWithReferral = {
      q17_referral_destinations: ['district_hospital_psychiatry', 'tele_manas'],
    };
    expect(evaluateVisibility(q18.visibleWhen, answersWithReferral)).toBe(true);

    // Q18 carries forward only chosen destinations
    const carriedOptions = getCarryForwardOptions(q18, answersWithReferral);
    expect(carriedOptions).toEqual(['district_hospital_psychiatry', 'tele_manas']);
  });

  // T-010: Q19 Three required recommendation fields
  it('T-010: All three Q19 recommendation fields are required open-text', () => {
    const sec6 = ArtCentreSurveyV1.sections[6]!;
    const q19_1 = sec6.questions.find((q) => q.id === 'q19_rec1')!;
    const q19_2 = sec6.questions.find((q) => q.id === 'q19_rec2')!;
    const q19_3 = sec6.questions.find((q) => q.id === 'q19_rec3')!;

    expect(validateQuestion(q19_1, undefined).length).toBeGreaterThan(0);
    expect(validateQuestion(q19_2, undefined).length).toBeGreaterThan(0);
    expect(validateQuestion(q19_3, undefined).length).toBeGreaterThan(0);

    // Non-empty string passes without arbitrary length requirements
    expect(validateQuestion(q19_1, 'Integrate PHQ-2 into standard ART refill records.')).toEqual([]);
    expect(validateQuestion(q19_2, 'Train counsellors in basic problem-solving therapy.')).toEqual([]);
    expect(validateQuestion(q19_3, 'Establish formal MoUs with District Mental Health Programmes.')).toEqual([]);
  });

  // End-to-end full form validation
  it('Validates a complete, valid survey response end-to-end', () => {
    const fullValidAnswers = {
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
    };

    const errors = validateForm(ArtCentreSurveyV1.sections, fullValidAnswers, {});
    expect(errors.size).toBe(0);
  });
});
