import { describe, it, expect } from 'bun:test';
import {
  CANONICAL_EXPORT_MANIFEST,
  mapSubmissionToManifestRow,
  formatMatrixRatingLabel,
  formatConfidenceRatingLabel,
} from '@aff/form-schema';
import { SubmissionReportingMapper } from '../../../../apps/worker/src/mapper';

describe('Authoritative Canonical Google Sheets Export Suite', () => {
  const sampleSubmissionA = {
    submissionId: 'sub-aaaa-1111-2222-333344445555',
    formId: 'art-centre-mental-health',
    formVersion: '1.0.0',
    lookupDatasetVersion: '2026.1.0',
    revisionNumber: 1,
    clientSubmittedAt: '2026-08-20T10:00:00.000Z',
    serverAcceptedAt: '2026-08-20T10:00:02.000Z',
    serverStatus: 'accepted',
    sheetsStatus: 'exported',
    answers: {
      consent: 'agree',
      q1_state: 'state_mh',
      q2_district: 'dist_state_mh_thane',
      q3_art_centre: 'artc_280_thane',
      q4_role: 'counsellor',
      q5_prevalence: 'prev_25_50',
      q6_conditions: ['depression', 'anxiety'],
      q7_specialised_support: ['depression'],
      q8_vulnerable_groups: ['transgender_individuals', 'female_sex_workers'],
      q9_care_journey_points: ['at_diagnosis', 'treatment_failure'],
      q10_impact_matrix: {
        row_adherence: 'major_impact',
        row_retention: 'very_major_impact',
        row_timely_initiation: 'moderate_impact',
        row_appointment_attendance: 'major_impact',
        row_viral_suppression: 'moderate_impact',
        row_quality_of_life: 'very_major_impact',
      },
      q11_identification_approaches: ['routine_clinical_observation', 'informal_inquiries'],
      q12_screening_tools: ['phq_9', 'gad_7'],
      q13_confidence_matrix: {
        row_recognising_common: 'moderately_confident',
        row_identifying_suicide_risk: 'very_confident',
        row_triaging_specialist: 'slightly_confident',
      },
      q14_service_adequacy: 'inadequate',
      q15_referral_pathways: 'informal_ad_hoc',
      q16_feedback_frequency: 'rarely',
      q17_referral_destinations: ['district_hospital_psychiatry', 'private_psychiatrist'],
      q18_primary_destination: 'district_hospital_psychiatry',
      q19_rec1: 'Integrate dedicated on-site mental health counsellors at high-volume ART centres.',
      q19_rec2: 'Provide mandatory quarterly refresher training on PHQ-9 and suicide risk assessment.',
      q19_rec3: 'Standardise institutional referral feedback mechanisms between ART and psychiatry.',
    },
    answerLabels: {
      q1_state: 'Maharashtra',
      q2_district: 'Thane',
      q3_art_centre: 'Civil Hospital ART Centre, Thane',
      q4_role: 'ART Counsellor',
      q5_prevalence: '25% to 50%',
      q6_conditions: ['Depression / low mood', 'Anxiety / excessive worry'],
      q7_specialised_support: ['Depression / low mood'],
      q8_vulnerable_groups: ['Transgender / gender non-conforming individuals', 'Female sex workers (FSW)'],
      q9_care_journey_points: ['At initial HIV diagnosis / pre-ART counselling', 'During ART regimen switch / treatment failure'],
      q11_identification_approaches: ['Routine clinical observation during consultation', 'Informal inquiries by counsellors / staff'],
      q12_screening_tools: ['Patient Health Questionnaire (PHQ-9)', 'Generalized Anxiety Disorder scale (GAD-7)'],
      q14_service_adequacy: 'Inadequate / minimal services available',
      q15_referral_pathways: 'Informal / ad hoc linkages only',
      q16_feedback_frequency: 'Rarely',
      q17_referral_destinations: ['District Hospital / Medical College Psychiatry OPD', 'Private Psychiatrist / Psychologist'],
      q18_primary_destination: 'District Hospital / Medical College Psychiatry OPD',
    },
    otherSpecifyValues: {},
    editReason: 'Initial submission',
    exportJobId: 'exp_aaaa_001',
  };

  const sampleSubmissionB = {
    ...sampleSubmissionA,
    submissionId: 'sub-bbbb-2222-3333-444455556666',
    answers: {
      ...sampleSubmissionA.answers,
      q1_state: 'state_ka',
      q2_district: 'dist_bengaluru_urban',
      q3_art_centre: 'artc_bowring',
      q4_role: 'medical_officer',
    },
    answerLabels: {
      ...sampleSubmissionA.answerLabels,
      q1_state: 'Karnataka',
      q2_district: 'Bengaluru Urban',
      q3_art_centre: 'Bowring & Lady Curzon Hospital ART Centre',
      q4_role: 'Medical Officer',
    },
    exportJobId: 'exp_bbbb_002',
  };

  it('Phase 2 & 3: Manifest defines exactly 50 canonical columns in consecutive sequence', () => {
    expect(CANONICAL_EXPORT_MANIFEST.length).toBe(50);
    CANONICAL_EXPORT_MANIFEST.forEach((col, idx) => {
      expect(col.index).toBe(idx + 1);
      expect(col.key).toBeDefined();
      expect(col.header).toBeDefined();
      expect(col.bg).toBeDefined();
      expect(col.width).toBeGreaterThan(0);
    });

    // Check specific milestone columns
    expect(CANONICAL_EXPORT_MANIFEST[0].header).toBe('Submission ID');
    expect(CANONICAL_EXPORT_MANIFEST[1].header).toBe('Revision Number');
    expect(CANONICAL_EXPORT_MANIFEST[8].header).toBe('State Code');
    expect(CANONICAL_EXPORT_MANIFEST[9].header).toBe('State');
    expect(CANONICAL_EXPORT_MANIFEST[10].header).toBe('District Code');
    expect(CANONICAL_EXPORT_MANIFEST[11].header).toBe('District');
    expect(CANONICAL_EXPORT_MANIFEST[12].header).toBe('ART Centre Code');
    expect(CANONICAL_EXPORT_MANIFEST[13].header).toBe('ART Centre');
    expect(CANONICAL_EXPORT_MANIFEST[14].header).toBe('Role Code');
    expect(CANONICAL_EXPORT_MANIFEST[15].header).toBe('Current Role');
    expect(CANONICAL_EXPORT_MANIFEST[43].header).toBe('Q18 Primary Referral Destination');
    expect(CANONICAL_EXPORT_MANIFEST[44].header).toContain('Q19 Recommendation');
    expect(CANONICAL_EXPORT_MANIFEST[47].header).toBe('Edit Reason');
    expect(CANONICAL_EXPORT_MANIFEST[48].header).toBe('Last Exported At');
    expect(CANONICAL_EXPORT_MANIFEST[49].header).toBe('Export Job ID');
  });

  it('Phase 2 & 3: Row mapper generates exactly 50 aligned values for v1.1.0 submissions', () => {
    const sampleV1_1 = {
      submissionId: 'sub-1100-2222-3333-444455556666',
      formId: 'art-centre-mental-health',
      formVersion: '1.1.0',
      lookupDatasetVersion: '2026.1.0',
      revisionNumber: 1,
      clientSubmittedAt: '2026-08-21T10:00:00.000Z',
      serverAcceptedAt: '2026-08-21T10:00:02.000Z',
      serverStatus: 'accepted',
      sheetsStatus: 'exported',
      answers: {
        consent: 'agree',
        q1_state: 'state_ka',
        q2_district: 'dist_bangalore',
        q3_art_centre: 'Bowring & Lady Curzon Hospital ART Centre',
        q4_role: 'smo_mo',
        q5_prevalence: 'very_common',
        q6_conditions: ['depression', 'anxiety_panic'],
        q7_specialised_support: ['depression'],
        q8_vulnerable_groups: ['adolescents_young_adults'],
        q9_care_journey_points: ['at_after_hiv_diagnosis'],
        q10_impact_matrix: {
          row_adherence: 'col_major_impact',
          row_retention: 'col_moderate_impact',
          row_timely_initiation: 'col_no_impact',
          row_appointment_attendance: 'col_dont_know',
          row_viral_suppression: 'col_major_impact',
          row_quality_of_life: 'col_moderate_impact',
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
        q19_recommendation: 'Establish tele-counselling protocols across district ART nodes.',
      },
      answerLabels: {
        q1_state: 'Karnataka',
        q2_district: 'Bengaluru Urban',
        q3_art_centre: 'Bowring & Lady Curzon Hospital ART Centre',
        q4_role: 'Doctor (SMO/MO)',
        q5_prevalence: 'Very common (More than 25%)',
        q6_conditions: ['Depression', 'Anxiety or panic disorders'],
        q7_specialised_support: ['Depression'],
        q8_vulnerable_groups: ['Adolescents and young adults'],
        q9_care_journey_points: ['At or immediately after HIV diagnosis'],
        q11_identification_approaches: ['Assessment by Doctor/Counsellor'],
        q12_screening_tools: ['PHQ-9'],
        q14_service_adequacy: 'Adequate',
        q15_referral_pathways: 'A formal, documented referral pathway is available',
        q16_feedback_frequency: 'Routinely received',
        q17_referral_destinations: ['District Mental Health Programme (DMHP) services'],
      },
    };

    const rowV1_1 = mapSubmissionToManifestRow(sampleV1_1);
    expect(rowV1_1.length).toBe(50);
    expect(rowV1_1[5]).toBe('v1.1.0');
    expect(rowV1_1[17]).toBe('Very common (More than 25%)');
    expect(rowV1_1[25]).toBe('Major impact (4)');
    expect(rowV1_1[28]).toBe('I don’t know');
    expect(rowV1_1[31]).toBe('Assessment by Doctor/Counsellor');
    expect(rowV1_1[35]).toBe('Very confident (4)');
    expect(rowV1_1[36]).toBe('Not at all confident');
    expect(rowV1_1[37]).toBe('I don’t know');
    expect(rowV1_1[38]).toBe('Adequate');
    expect(rowV1_1[44]).toBe('Establish tele-counselling protocols across district ART nodes.');
    expect(rowV1_1[45]).toBe(''); // Rec 2 empty for v1.1.0
    expect(rowV1_1[46]).toBe(''); // Rec 3 empty for v1.1.0
  });

  it('Phase 2 & 3: Row mapper generates exactly 50 aligned values with no length drift', () => {
    const rowA = mapSubmissionToManifestRow(sampleSubmissionA);
    expect(rowA.length).toBe(50);
    expect(rowA.length).toBe(CANONICAL_EXPORT_MANIFEST.length);

    // Metadata
    expect(rowA[0]).toBe('sub-aaaa-1111-2222-333344445555');
    expect(rowA[1]).toBe('1');
    expect(rowA[2]).toBe('accepted');
    expect(rowA[3]).toBe('exported');
    expect(rowA[4]).toBe('art-centre-mental-health');
    expect(rowA[5]).toBe('v1.0.0');

    // Section 1: Facility Profile paired codes and human labels
    expect(rowA[8]).toBe('state_mh');
    expect(rowA[9]).toBe('Maharashtra');
    expect(rowA[10]).toBe('dist_state_mh_thane');
    expect(rowA[11]).toBe('Thane');
    expect(rowA[12]).toBe('artc_280_thane');
    expect(rowA[13]).toBe('Civil Hospital ART Centre, Thane');
    expect(rowA[14]).toBe('counsellor');
    expect(rowA[15]).toBe('ART Counsellor');

    // Section 2: Mental Health Needs
    expect(rowA[17]).toBe('25% to 50%');
    expect(rowA[18]).toBe('Depression / low mood; Anxiety / excessive worry');
    expect(rowA[20]).toBe('Depression / low mood');
    expect(rowA[25]).toBe('Major impact (4)');
    expect(rowA[26]).toBe('Very major impact (5)');

    // Section 3: Integration & Services
    expect(rowA[35]).toBe('Moderately confident (3)');
    expect(rowA[36]).toBe('Very confident (4)');
    expect(rowA[37]).toBe('Slightly confident (2)');
    expect(rowA[38]).toBe('Inadequate / minimal services available');
    expect(rowA[39]).toBe('Informal / ad hoc linkages only');
    expect(rowA[40]).toBe('Rarely');
    expect(rowA[41]).toBe('District Hospital / Medical College Psychiatry OPD; Private Psychiatrist / Psychologist');
    expect(rowA[43]).toBe('District Hospital / Medical College Psychiatry OPD');

    // Section 4: Recommendations
    expect(rowA[44]).toBe('Integrate dedicated on-site mental health counsellors at high-volume ART centres.');
    expect(rowA[45]).toBe('Provide mandatory quarterly refresher training on PHQ-9 and suicide risk assessment.');
    expect(rowA[46]).toBe('Standardise institutional referral feedback mechanisms between ART and psychiatry.');

    // Audit
    expect(rowA[47]).toBe('Initial submission');
    expect(rowA[49]).toBe('exp_aaaa_001');
  });

  it('Phase 5 & 7: End-to-End Simulation of Two Distinct Submissions and Revision In-Place Update', () => {
    // Simulated Google Sheets Workbook State
    const mockIndexSheet = new Map<string, { revision: number; row: number; hash: string }>();
    const mockSubmissionsSheet: string[][] = [
      ['Title Banner Row 1'],
      CANONICAL_EXPORT_MANIFEST.map((c) => `${c.index}\n${c.header}`),
    ];

    function processSubmission(sub: typeof sampleSubmissionA) {
      const flatRow = mapSubmissionToManifestRow(sub);
      const subId = String(sub.submissionId).trim();
      const rev = Number(sub.revisionNumber) || 1;

      // Assertion rule
      if (flatRow.length !== CANONICAL_EXPORT_MANIFEST.length) {
        throw new Error('Manifest length mismatch');
      }

      const existing = mockIndexSheet.get(subId);
      if (existing) {
        // IN-PLACE UPDATE
        const action = rev > existing.revision ? 'updated' : 'idempotent_refresh';
        mockSubmissionsSheet[existing.row - 1] = flatRow; // 0-indexed array vs 1-indexed sheet
        mockIndexSheet.set(subId, { revision: rev, row: existing.row, hash: 'hash_' + rev });
        return { ok: true, submissionId: subId, revisionNumber: rev, sheetRow: existing.row, action };
      } else {
        // NEW SUBMISSION INSERTION
        const nextRow = mockSubmissionsSheet.length + 1; // 1-indexed
        mockSubmissionsSheet.push(flatRow);
        mockIndexSheet.set(subId, { revision: rev, row: nextRow, hash: 'hash_' + rev });
        return { ok: true, submissionId: subId, revisionNumber: rev, sheetRow: nextRow, action: 'created' };
      }
    }

    // 1. Submission A -> Row 3
    const resA1 = processSubmission(sampleSubmissionA);
    expect(resA1.action).toBe('created');
    expect(resA1.sheetRow).toBe(3);
    expect(mockSubmissionsSheet.length).toBe(3);
    expect(mockSubmissionsSheet[2][0]).toBe(sampleSubmissionA.submissionId);

    // 2. Submission B -> Row 4
    const resB1 = processSubmission(sampleSubmissionB);
    expect(resB1.action).toBe('created');
    expect(resB1.sheetRow).toBe(4);
    expect(mockSubmissionsSheet.length).toBe(4);
    expect(mockSubmissionsSheet[3][0]).toBe(sampleSubmissionB.submissionId);

    // 3. Revise Submission A (Revision 2) -> Must update Row 3 in place, NOT append Row 5
    const sampleSubmissionA_Rev2 = {
      ...sampleSubmissionA,
      revisionNumber: 2,
      editReason: 'Updated recommendation 1 after medical officer review',
      answers: {
        ...sampleSubmissionA.answers,
        q19_rec1: 'Updated recommendation: Station dedicated psychiatrists at regional hubs.',
      },
    };

    const resA2 = processSubmission(sampleSubmissionA_Rev2);
    expect(resA2.action).toBe('updated');
    expect(resA2.sheetRow).toBe(3);
    expect(mockSubmissionsSheet.length).toBe(4); // Still exactly 4 total rows in sheet!
    expect(mockSubmissionsSheet[2][0]).toBe(sampleSubmissionA.submissionId);
    expect(mockSubmissionsSheet[2][1]).toBe('2'); // Revision 2
    expect(mockSubmissionsSheet[2][44]).toBe('Updated recommendation: Station dedicated psychiatrists at regional hubs.');
    expect(mockSubmissionsSheet[2][47]).toBe('Updated recommendation 1 after medical officer review');

    // 4. Idempotent Replay of Revision 2 -> Returns idempotent_refresh on Row 3, no row added
    const resA2_Replay = processSubmission(sampleSubmissionA_Rev2);
    expect(resA2_Replay.action).toBe('idempotent_refresh');
    expect(resA2_Replay.sheetRow).toBe(3);
    expect(mockSubmissionsSheet.length).toBe(4);
  });
});
