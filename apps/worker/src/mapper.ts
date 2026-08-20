import type { CreateSubmissionRequest } from '@aff/contracts';
import { mapSubmissionToManifestRow } from '@aff/form-schema';

export interface FlatSubmissionRow {
  submissionId: string;
  formVersion: string;
  lookupVersion: string;
  clientSubmittedAt: string;
  serverAcceptedAt: string;
  state: string;
  district: string;
  artCentre: string;
  role: string;
  roleOther?: string;
  q5Prevalence: string;
  q6Conditions: string;
  q6ConditionsOther?: string;
  q7SpecialisedSupport: string;
  q8VulnerableGroups: string;
  q8VulnerableGroupsOther?: string;
  q9CareJourneyPoints: string;
  q9CareJourneyPointsOther?: string;
  q10AdherenceImpact: string;
  q10RetentionImpact: string;
  q10TimelyInitiationImpact: string;
  q10AppointmentAttendanceImpact: string;
  q10ViralSuppressionImpact: string;
  q10QualityOfLifeImpact: string;
  q11IdentificationApproaches: string;
  q11IdentificationOther?: string;
  q12ScreeningTools: string;
  q12ScreeningToolsOther?: string;
  q13RecognisingCommonConfidence: string;
  q13IdentifyingSuicideRiskConfidence: string;
  q13TriagingSpecialistConfidence: string;
  q14ServiceAdequacy: string;
  q15ReferralPathways: string;
  q16FeedbackFrequency: string;
  q17ReferralDestinations: string;
  q17ReferralDestinationsOther?: string;
  q19Recommendation1: string;
  q19Recommendation2: string;
  q19Recommendation3: string;
}

export interface LongAnswerRow {
  submissionId: string;
  questionId: string;
  matrixRowCode?: string;
  answerCode: string;
  otherSpecifyText?: string;
  submittedAt: string;
}

export class SubmissionReportingMapper {
  /**
   * Map canonical submission into canonical 50-column array matching the shared manifest.
   */
  static mapToManifestRow(
    sub: CreateSubmissionRequest,
    answerLabels?: Record<string, any>,
  ): string[] {
    return mapSubmissionToManifestRow(sub, answerLabels);
  }

  /**
   * Map canonical submission into a flat single-row reporting record.
   */
  static mapToFlatRow(
    sub: CreateSubmissionRequest,
    serverAcceptedAt = new Date().toISOString(),
  ): FlatSubmissionRow {
    const a = sub.answers as Record<string, any>;
    const others = sub.otherSpecifyValues || {};

    const q10 = (a['q10_impact_matrix'] as Record<string, string>) || {};
    const q13 = (a['q13_confidence_matrix'] as Record<string, string>) || {};

    return {
      submissionId: sub.submissionId,
      formVersion: sub.formVersion,
      lookupVersion: sub.lookupDatasetVersion,
      clientSubmittedAt: sub.clientSubmittedAt,
      serverAcceptedAt,
      state: String(a['q1_state'] || ''),
      district: String(a['q2_district'] || ''),
      artCentre: String(a['q3_art_centre'] || ''),
      role: String(a['q4_role'] || ''),
      roleOther: others['q4_role'],
      q5Prevalence: String(a['q5_prevalence'] || ''),
      q6Conditions: Array.isArray(a['q6_conditions']) ? a['q6_conditions'].join(', ') : '',
      q6ConditionsOther: others['q6_conditions'],
      q7SpecialisedSupport: Array.isArray(a['q7_specialised_support'])
        ? a['q7_specialised_support'].join(', ')
        : '',
      q8VulnerableGroups: Array.isArray(a['q8_vulnerable_groups'])
        ? a['q8_vulnerable_groups'].join(', ')
        : '',
      q8VulnerableGroupsOther: others['q8_vulnerable_groups'],
      q9CareJourneyPoints: Array.isArray(a['q9_care_journey_points'])
        ? a['q9_care_journey_points'].join(', ')
        : '',
      q9CareJourneyPointsOther: others['q9_care_journey_points'],
      q10AdherenceImpact: q10['row_adherence'] || '',
      q10RetentionImpact: q10['row_retention'] || '',
      q10TimelyInitiationImpact: q10['row_timely_initiation'] || '',
      q10AppointmentAttendanceImpact: q10['row_appointment_attendance'] || '',
      q10ViralSuppressionImpact: q10['row_viral_suppression'] || '',
      q10QualityOfLifeImpact: q10['row_quality_of_life'] || '',
      q11IdentificationApproaches: Array.isArray(a['q11_identification_approaches'])
        ? a['q11_identification_approaches'].join(', ')
        : '',
      q11IdentificationOther: others['q11_identification_approaches'],
      q12ScreeningTools: Array.isArray(a['q12_screening_tools'])
        ? a['q12_screening_tools'].join(', ')
        : '',
      q12ScreeningToolsOther: others['q12_screening_tools'],
      q13RecognisingCommonConfidence: q13['row_recognising_common'] || '',
      q13IdentifyingSuicideRiskConfidence: q13['row_identifying_suicide_risk'] || '',
      q13TriagingSpecialistConfidence: q13['row_triaging_specialist'] || '',
      q14ServiceAdequacy: String(a['q14_service_adequacy'] || ''),
      q15ReferralPathways: String(a['q15_referral_pathways'] || ''),
      q16FeedbackFrequency: String(a['q16_feedback_frequency'] || ''),
      q17ReferralDestinations: Array.isArray(a['q17_referral_destinations'])
        ? a['q17_referral_destinations'].join(', ')
        : '',
      q17ReferralDestinationsOther: others['q17_referral_destinations'],
      q19Recommendation1: String(a['q19_rec1'] || ''),
      q19Recommendation2: String(a['q19_rec2'] || ''),
      q19Recommendation3: String(a['q19_rec3'] || ''),
    };
  }

  /**
   * Normalize submission into long-format rows (1 row per question / matrix row).
   */
  static mapToLongRows(sub: CreateSubmissionRequest): LongAnswerRow[] {
    const rows: LongAnswerRow[] = [];
    const answers = sub.answers as Record<string, any>;
    const others = sub.otherSpecifyValues || {};

    for (const [qId, ans] of Object.entries(answers)) {
      if (ans === undefined || ans === null) continue;

      if (qId === 'q10_impact_matrix' || qId === 'q13_confidence_matrix') {
        const matrixObj = ans as Record<string, string>;
        for (const [rowCode, val] of Object.entries(matrixObj)) {
          rows.push({
            submissionId: sub.submissionId,
            questionId: qId,
            matrixRowCode: rowCode,
            answerCode: String(val),
            submittedAt: sub.clientSubmittedAt,
          });
        }
      } else if (Array.isArray(ans)) {
        for (const item of ans) {
          rows.push({
            submissionId: sub.submissionId,
            questionId: qId,
            answerCode: String(item),
            otherSpecifyText: item === 'other' ? others[qId] : undefined,
            submittedAt: sub.clientSubmittedAt,
          });
        }
      } else {
        rows.push({
          submissionId: sub.submissionId,
          questionId: qId,
          answerCode: String(ans),
          otherSpecifyText: ans === 'other' ? others[qId] : undefined,
          submittedAt: sub.clientSubmittedAt,
        });
      }
    }

    return rows;
  }
}
