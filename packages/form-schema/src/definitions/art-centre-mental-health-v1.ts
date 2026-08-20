// ============================================================================
// Alliance Field Forms - Authoritative Form Definition
// Survey: Online Survey of Mental Health Needs, Services and Integration within ART Services
// Version: 1.0.0
// Target: ART Centre Doctors (SMO/MO) and ART Counsellors
// ============================================================================

import type { FormDefinition } from '../types';

export const ArtCentreSurveyV1: FormDefinition = {
  formId: 'art-centre-mental-health',
  version: '1.0.0',
  title: 'Mental Health Care for PLHIV - Need Assessment',
  description:
    'Authoritative digital assessment instrument for ART Centre Medical Officers and Counsellors across India.',
  sections: [
    // Consent Section
    {
      id: 'section_consent',
      title: 'Participant Information and Consent',
      questions: [
        {
          id: 'consent',
          type: 'single',
          label: 'Do you agree to voluntarily participate in this survey?',
          description:
            'You are invited to participate in this survey, which aims to understand mental health needs, available services, referral systems, and challenges related to integrating mental health care within HIV/ART services. Your participation is voluntary. The information you provide will be used for survey and programme-planning purposes. You may choose not to participate and may stop the survey at any time.',
          required: true,
          options: [
            {
              id: 'agree',
              label: 'I agree to voluntarily participate in this survey',
            },
            {
              id: 'decline',
              label: 'I do not agree to participate',
            },
          ],
        },
      ],
    },

    // Section 1: Facility Profile & Respondent Role
    {
      id: 'section_1_facility_profile',
      title: 'Section 1: Facility Profile & Respondent Role',
      questions: [
        {
          id: 'q1_state',
          type: 'select',
          label: '1. State / Union Territory',
          required: true,
          lookupSource: 'states',
        },
        {
          id: 'q2_district',
          type: 'select',
          label: '2. District',
          required: true,
          lookupSource: 'districts',
        },
        {
          id: 'q3_art_centre',
          type: 'select',
          label: '3. Name of ART Centre',
          required: true,
          lookupSource: 'art_centres',
        },
        {
          id: 'q4_role',
          type: 'single',
          label: '4. What is your primary role at the ART Centre?',
          required: true,
          options: [
            {
              id: 'smo_mo',
              label: 'Senior Medical Officer / Medical Officer (SMO/MO)',
            },
            {
              id: 'staff_nurse',
              label: 'Staff Nurse',
            },
            {
              id: 'counsellor',
              label: 'ART Counsellor',
            },
            {
              id: 'data_manager',
              label: 'Data Manager',
            },
            {
              id: 'pharmacist',
              label: 'Pharmacist',
            },
            {
              id: 'care_coordinator',
              label: 'Care Coordinator',
            },
            {
              id: 'peer_educator',
              label: 'Peer Educator',
            },
            {
              id: 'community_care_coordinator',
              label: 'Community Care Coordinator (CSC)',
            },
            {
              id: 'lab_technician',
              label: 'Lab Technician',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
          otherSpecifyForOptionId: 'other',
        },
      ],
    },

    // Section 2: Mental Health Needs & Disease Burden
    {
      id: 'section_2_needs_burden',
      title: 'Section 2: Mental Health Needs & Disease Burden',
      questions: [
        {
          id: 'q5_prevalence',
          type: 'single',
          label:
            '5. In your clinical experience at this ART Centre, how common are mental health symptoms or conditions among the PLHIV you serve?',
          required: true,
          options: [
            {
              id: 'very_common',
              label: 'Very common (81–100% of patients)',
            },
            {
              id: 'common',
              label: 'Common (61–80% of patients)',
            },
            {
              id: 'moderately_common',
              label: 'Moderately common (41–60% of patients)',
            },
            {
              id: 'uncommon',
              label: 'Uncommon (21–40% of patients)',
            },
            {
              id: 'rare',
              label: 'Rare (1–20% of patients)',
            },
            {
              id: 'not_seen',
              label: 'Not seen / None (0%)',
            },
            {
              id: 'dont_know',
              label: 'Do not know / Unsure',
            },
          ],
        },
        {
          id: 'q6_conditions',
          type: 'multi',
          label:
            '6. Which mental health conditions or psychosocial concerns are frequently encountered among PLHIV at your ART Centre? (Select all that apply)',
          required: true,
          options: [
            {
              id: 'depression',
              label: 'Depression',
            },
            {
              id: 'anxiety_panic',
              label: 'Anxiety or panic disorders',
            },
            {
              id: 'schizophrenia',
              label: 'Schizophrenia',
            },
            {
              id: 'bipolar',
              label: 'Bipolar disorder',
            },
            {
              id: 'adhd',
              label: 'Attention-deficit/hyperactivity disorder (ADHD)',
            },
            {
              id: 'epilepsy',
              label: 'Epilepsy',
            },
            {
              id: 'dementia',
              label: "Dementia, including Alzheimer's disease",
            },
            {
              id: 'suicidal_thoughts',
              label: 'Suicidal thoughts or self-harm concerns',
            },
            {
              id: 'alcohol_substance_disorders',
              label: 'Alcohol and other substance-use disorders',
            },
            {
              id: 'stigma_discrimination',
              label: 'HIV-related stigma or discrimination',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
          otherSpecifyForOptionId: 'other',
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select at least one condition or concern.',
            },
          ],
        },
        {
          id: 'q7_specialised_support',
          type: 'multi',
          label:
            '7. Among the conditions/concerns selected in Question 6, which require expert/specialised mental health support beyond what can be managed at the ART Centre? (Select all that apply)',
          required: true,
          carryForwardFrom: 'q6_conditions',
          exclusiveOptionIds: ['none_of_selected'],
          options: [
            {
              id: 'depression',
              label: 'Depression',
            },
            {
              id: 'anxiety_panic',
              label: 'Anxiety or panic disorders',
            },
            {
              id: 'schizophrenia',
              label: 'Schizophrenia',
            },
            {
              id: 'bipolar',
              label: 'Bipolar disorder',
            },
            {
              id: 'adhd',
              label: 'Attention-deficit/hyperactivity disorder (ADHD)',
            },
            {
              id: 'epilepsy',
              label: 'Epilepsy',
            },
            {
              id: 'dementia',
              label: "Dementia, including Alzheimer's disease",
            },
            {
              id: 'suicidal_thoughts',
              label: 'Suicidal thoughts or self-harm concerns',
            },
            {
              id: 'alcohol_substance_disorders',
              label: 'Alcohol and other substance-use disorders',
            },
            {
              id: 'stigma_discrimination',
              label: 'HIV-related stigma or discrimination',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
            {
              id: 'none_of_selected',
              label: 'None of the selected concerns require expert/specialised support',
            },
          ],
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select at least one option, or choose "None of the selected concerns require expert/specialised support".',
            },
          ],
        },
        {
          id: 'q8_vulnerable_groups',
          type: 'multi',
          label:
            '8. Which specific groups or sub-populations of PLHIV have greater or distinct mental health needs at your facility? (Select all that apply)',
          required: true,
          options: [
            {
              id: 'adolescents_young_adults',
              label: 'Adolescents and young adults',
            },
            {
              id: 'women',
              label: 'Women',
            },
            {
              id: 'men',
              label: 'Men',
            },
            {
              id: 'transgender_people',
              label: 'Transgender people',
            },
            {
              id: 'msm',
              label: 'Men who have sex with men (MSM)',
            },
            {
              id: 'pwid',
              label: 'People who inject drugs (PWID)',
            },
            {
              id: 'sex_workers',
              label: 'Sex workers',
            },
            {
              id: 'migrants_mobile_populations',
              label: 'Migrants or mobile populations',
            },
            {
              id: 'newly_diagnosed_plhiv',
              label: 'Newly diagnosed PLHIV',
            },
            {
              id: 'long_term_art_clients',
              label: 'Long-term ART clients',
            },
            {
              id: 'clients_treatment_failure',
              label: 'Clients experiencing treatment failure',
            },
            {
              id: 'clients_advanced_hiv',
              label: 'Clients with advanced HIV disease',
            },
            {
              id: 'pregnant_postpartum_women',
              label: 'Pregnant or postpartum women',
            },
            {
              id: 'older_adults_50_plus',
              label: 'Older adults (50 years and above)',
            },
            {
              id: 'clients_experiencing_violence',
              label: 'Clients experiencing violence',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
          otherSpecifyForOptionId: 'other',
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select at least one vulnerable group.',
            },
          ],
        },
        {
          id: 'q9_care_journey_points',
          type: 'multi',
          label:
            '9. At which points in the HIV care journey do mental health concerns most critically require attention at your ART Centre? (Select all that apply)',
          required: true,
          options: [
            {
              id: 'at_after_hiv_diagnosis',
              label: 'At or immediately after HIV diagnosis',
            },
            {
              id: 'art_initiation_early_phase',
              label: 'ART initiation or early phase of ART',
            },
            {
              id: 'routine_long_term_care',
              label: 'Routine long-term HIV care',
            },
            {
              id: 'suspected_confirmed_failure',
              label: 'Suspected or confirmed treatment failure',
            },
            {
              id: 'advanced_hiv_deterioration',
              label: 'Advanced HIV disease or clinical deterioration',
            },
            {
              id: 'pregnancy_postpartum_period',
              label: 'Pregnancy or postpartum period',
            },
            {
              id: 'adolescence_transition',
              label: 'Adolescence or transition to adult care',
            },
            {
              id: 'status_disclosure_events',
              label: 'HIV status disclosure-related events',
            },
            {
              id: 'major_crises',
              label: 'Major family, social, or economic crises',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
          otherSpecifyForOptionId: 'other',
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select at least one care-journey point.',
            },
          ],
        },
      ],
    },

    // Section 3: Impact of Mental Health Problems on HIV Treatment and Care
    {
      id: 'section_3_treatment_impact',
      title: 'Section 3: Impact of Mental Health Problems on HIV Treatment and Care',
      description:
        'Severity of impact of comorbid mental health problems on specific HIV care and clinical outcomes.',
      questions: [
        {
          id: 'q10_impact_matrix',
          type: 'matrix',
          label:
            '10. In your clinical experience, rate the severity of impact that comorbid mental health problems have on each of the following HIV treatment and care outcomes:',
          required: true,
          matrix: {
            rows: [
              { id: 'row_adherence', label: 'ART adherence' },
              { id: 'row_retention', label: 'Retention in HIV care' },
              { id: 'row_timely_initiation', label: 'Timely ART initiation' },
              { id: 'row_appointment_attendance', label: 'Attendance at scheduled appointments' },
              { id: 'row_viral_suppression', label: 'Viral suppression and treatment outcomes' },
              { id: 'row_quality_of_life', label: 'Overall quality of life' },
            ],
            columns: [
              { id: 'col_no_impact', label: 'No impact' },
              { id: 'col_slight_impact', label: 'Slight impact' },
              { id: 'col_moderate_impact', label: 'Moderate impact' },
              { id: 'col_major_impact', label: 'Major impact' },
              { id: 'col_very_major_impact', label: 'Very major impact' },
              { id: 'col_unable_to_assess', label: 'Unable to assess' },
            ],
          },
          validation: [
            {
              type: 'all_rows_required',
              message: 'Please answer all 6 rows of the impact assessment.',
            },
          ],
        },
      ],
    },

    // Section 4: Identification, Screening and Risk Response
    {
      id: 'section_4_identification_screening',
      title: 'Section 4: Identification, Screening and Risk Response',
      description:
        'Current detection approaches, standardised screening instruments, and staff clinical confidence.',
      questions: [
        {
          id: 'q11_identification_approaches',
          type: 'multi',
          label:
            '11. How are mental health or psychosocial concerns currently identified among PLHIV at your ART Centre? (Select all that apply)',
          required: true,
          options: [
            {
              id: 'routine_clinical_enquiry_doctor',
              label: 'Routine clinical enquiry by a doctor',
            },
            {
              id: 'assessment_by_art_counsellor',
              label: 'Assessment by an ART Counsellor',
            },
            {
              id: 'routine_use_screening_tool',
              label: 'Routine use of a structured screening tool',
            },
            {
              id: 'formal_psychiatric_assessment',
              label: 'Formal psychiatric or mental health assessment',
            },
            {
              id: 'client_self_report',
              label: 'Client self-report or unsolicited disclosure',
            },
            {
              id: 'concerns_when_apparent',
              label: 'Concerns are identified only when they become apparent',
            },
            {
              id: 'no_routine_approach',
              label: 'No routine or standardised approach is in place',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
          otherSpecifyForOptionId: 'other',
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select at least one identification approach.',
            },
          ],
        },
        {
          id: 'q12_screening_tools',
          type: 'multi',
          label:
            '12. Which structured screening tools (if any) are currently used at your ART Centre? (Select all that apply)',
          required: true,
          exclusiveOptionIds: ['none'],
          options: [
            {
              id: 'phq_2',
              label: 'PHQ-2',
            },
            {
              id: 'phq_9',
              label: 'PHQ-9',
            },
            {
              id: 'gad_2',
              label: 'GAD-2',
            },
            {
              id: 'gad_7',
              label: 'GAD-7',
            },
            {
              id: 'audit',
              label: 'AUDIT',
            },
            {
              id: 'srq_20',
              label: 'SRQ-20',
            },
            {
              id: 'ghq',
              label: 'GHQ',
            },
            {
              id: 'none',
              label: 'None',
            },
            {
              id: 'other',
              label: 'Other tool (Please specify)',
            },
          ],
          otherSpecifyForOptionId: 'other',
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select tools currently used, or select "None".',
            },
          ],
        },
        {
          id: 'q13_confidence_matrix',
          type: 'matrix',
          label:
            "13. Rate your staff team's current confidence level in performing each of the following mental health identification and triage tasks:",
          required: true,
          matrix: {
            rows: [
              {
                id: 'row_recognising_common',
                label: 'Recognising common conditions (e.g. depression, anxiety, substance use)',
              },
              {
                id: 'row_identifying_suicide_risk',
                label: 'Identifying suicide/self-harm or urgent risks',
              },
              {
                id: 'row_triaging_specialist',
                label: 'Identifying and triaging clients needing specialist assessment',
              },
            ],
            columns: [
              { id: 'col_not_confident', label: 'Not at all confident' },
              { id: 'col_slightly_confident', label: 'Slightly confident' },
              { id: 'col_moderately_confident', label: 'Moderately confident' },
              { id: 'col_very_confident', label: 'Very confident' },
              { id: 'col_extremely_confident', label: 'Extremely confident' },
              { id: 'col_not_part_of_role', label: 'Not part of my role' },
            ],
          },
          validation: [
            {
              type: 'all_rows_required',
              message: 'Please answer all 3 rows of the clinical confidence assessment.',
            },
          ],
        },
      ],
    },

    // Section 5: Existing Services and Referral Systems
    {
      id: 'section_5_services_referrals',
      title: 'Section 5: Existing Services and Referral Systems',
      description: 'Adequacy of current on-site care and external mental health linkages.',
      questions: [
        {
          id: 'q14_service_adequacy',
          type: 'single',
          label:
            '14. How would you describe the overall adequacy of available mental health services for PLHIV connected to your ART Centre?',
          required: true,
          options: [
            {
              id: 'highly_adequate',
              label: 'Highly adequate',
            },
            {
              id: 'adequate',
              label: 'Adequate',
            },
            {
              id: 'inadequate',
              label: 'Inadequate',
            },
            {
              id: 'no_services_available',
              label: 'No mental health services available',
            },
            {
              id: 'unable_to_assess',
              label: 'Unable to assess',
            },
          ],
        },
        {
          id: 'q15_referral_pathways',
          type: 'single',
          label:
            '15. What formal or informal referral pathways currently exist at your ART Centre for patients requiring specialised mental health care?',
          required: true,
          options: [
            {
              id: 'formal_documented_pathway',
              label: 'A formal, documented referral pathway is available',
            },
            {
              id: 'informal_ad_hoc_arrangements',
              label: 'Informal or ad hoc referral arrangements are used',
            },
            {
              id: 'no_referral_mechanism',
              label: 'No referral mechanism is available',
            },
            {
              id: 'dont_know',
              label: "Don't know",
            },
          ],
        },
        {
          id: 'q16_feedback_frequency',
          type: 'single',
          label:
            '16. When you refer a patient for external mental health care, how frequently do you receive outcome feedback or a counter-referral note?',
          required: true,
          options: [
            {
              id: 'routinely_received',
              label: 'Routinely received',
            },
            {
              id: 'sometimes_received',
              label: 'Sometimes received',
            },
            {
              id: 'never_received',
              label: 'Never received',
            },
            {
              id: 'not_applicable',
              label: 'Not applicable',
            },
          ],
        },
        {
          id: 'q17_referral_destinations',
          type: 'multi',
          label:
            '17. When referring a patient for external mental health care, where do you typically refer them? (Select all that apply)',
          required: true,
          exclusiveOptionIds: ['no_referral_available'],
          options: [
            {
              id: 'dmhp_services',
              label: 'District Mental Health Programme (DMHP) services',
            },
            {
              id: 'medical_college_govt_hospital_psychiatry',
              label: 'Psychiatry Department at a Medical College or other government hospital',
            },
            {
              id: 'govt_deaddiction_centre',
              label: 'Government de-addiction centre or substance-use treatment service',
            },
            {
              id: 'private_psychiatrist_psychologist',
              label: 'Private psychiatrist or psychologist',
            },
            {
              id: 'ngo_cbo',
              label: 'NGO or Community-Based Organisation (CBO)',
            },
            {
              id: 'tele_mental_health_service',
              label: 'Tele-Mental Health Service (for example, Tele-MANAS)',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
            {
              id: 'no_referral_available',
              label: 'No referral destination is currently available',
            },
          ],
          otherSpecifyForOptionId: 'other',
          validation: [
            {
              type: 'min_selections',
              value: 1,
              message: 'Please select referral destinations, or choose "No referral destination is currently available".',
            },
          ],
        },
      ],
    },

    // Section 6: Recommendations
    {
      id: 'section_6_recommendations',
      title: 'Section 6: Recommendations',
      description:
        'Three actionable recommendations for improving mental health integration within ART services.',
      questions: [
        {
          id: 'q19_rec1',
          type: 'text',
          label: '18.1 Recommendation 1',
          description:
            'Actionable policy, programme, service-delivery, workforce, financing, screening, referral, or coordination recommendation.',
          required: true,
        },
        {
          id: 'q19_rec2',
          type: 'text',
          label: '18.2 Recommendation 2',
          description:
            'Actionable policy, programme, service-delivery, workforce, financing, screening, referral, or coordination recommendation.',
          required: true,
        },
        {
          id: 'q19_rec3',
          type: 'text',
          label: '18.3 Recommendation 3',
          description:
            'Actionable policy, programme, service-delivery, workforce, financing, screening, referral, or coordination recommendation.',
          required: true,
        },
      ],
    },
  ],
};
