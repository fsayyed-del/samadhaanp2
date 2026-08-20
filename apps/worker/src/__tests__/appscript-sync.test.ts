import { describe, it, expect } from 'bun:test';
import { GoogleSheetsAdapter } from '../sheets-adapter';

describe('GoogleSheetsAdapter - Apps Script Webhook Suite', () => {
  const sampleSubmission = {
    submissionId: 'f1a2b3c4-d5e6-4a7b-8c9d-0e1f2a3b4c5d',
    idempotencyKey: 'idem-key-appscript-1',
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
      q6_conditions: ['depression'],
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
      q12_screening_tools: ['phq_2'],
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
      q19_rec1: 'Rec 1',
      q19_rec2: 'Rec 2',
      q19_rec3: 'Rec 3',
    },
    otherSpecifyValues: {},
    clientSubmittedAt: '2026-08-20T10:00:00.000Z',
    revisionNumber: 1,
  };

  it('1. Initial export creates new Google Sheet row', async () => {
    const res = await GoogleSheetsAdapter.exportSubmission(sampleSubmission, '2026-08-20T10:00:05.000Z');
    expect(res.success).toBe(true);
    expect(res.action).toBe('created');
    expect(res.rowNumber).toBeDefined();
  });

  it('2. Revision export updates existing row in place', async () => {
    const revisionSubmission = {
      ...sampleSubmission,
      revisionNumber: 2,
      editReason: 'Corrected primary referral destination based on register review',
      answers: {
        ...sampleSubmission.answers,
        q18_primary_destination: 'tele_mental_health_service',
      },
    };

    const res = await GoogleSheetsAdapter.exportSubmission(revisionSubmission, '2026-08-20T10:05:00.000Z');
    expect(res.success).toBe(true);
    expect(res.action).toBe('updated');
  });
});
