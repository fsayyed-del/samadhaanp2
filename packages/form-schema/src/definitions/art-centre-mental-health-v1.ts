import type { FormDefinition } from '../types';

/**
 * Authoritative Form Definition
 * Form: Online Survey of Mental Health Needs, Services and Integration within ART Services
 * Version: 1.0.0
 * Target: ART Centre Doctors (SMO/MO) and ART Counsellors
 */
export const ArtCentreSurveyV1: FormDefinition = {
  formId: 'art-centre-mental-health',
  version: '1.0.0',
  title: 'Online Survey of Mental Health Needs, Services and Integration within ART Services',
  description:
    'Authoritative assessment of mental health needs, existing services, screening practices, and referral systems at National ART Centres.',
  sections: [
    // Consent Section
    {
      id: 'section_consent',
      title: 'Participant Information and Consent',
      description:
        'Please read the participant information carefully. Participation in this assessment is voluntary. Declining consent will conclude the survey immediately.',
      questions: [
        {
          id: 'consent',
          type: 'single',
          label: 'Do you agree to voluntarily participate in this survey?',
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

    // Section 1: Respondent and Facility Profile
    {
      id: 'section_1_facility_profile',
      title: 'Section 1: Respondent and Facility Profile',
      description: 'Facility location and respondent designation details.',
      questions: [
        {
          id: 'q1_state',
          type: 'select',
          label: '1. State / Union Territory',
          required: true,
        },
        {
          id: 'q2_district',
          type: 'select',
          label: '2. District',
          required: true,
        },
        {
          id: 'q3_art_centre',
          type: 'select',
          label: '3. Name of ART Centre',
          required: true,
        },
        {
          id: 'q4_role',
          type: 'single',
          label: '4. Current role / designation at the ART Centre',
          required: true,
          otherSpecifyForOptionId: 'other',
          options: [
            { id: 'doctor', label: 'Doctor (SMO/MO)' },
            { id: 'counsellor', label: 'ART Counsellor' },
            { id: 'other', label: 'Other (Please specify)' },
          ],
        },
      ],
    },

    // Section 2: Mental Health Needs Among PLHIV
    {
      id: 'section_2_mental_health_needs',
      title: 'Section 2: Mental Health Needs Among PLHIV',
      description:
        'Assessment of mental health conditions, clinical priorities, vulnerable groups, and care-journey points.',
      questions: [
        {
          id: 'q5_prevalence',
          type: 'single',
          label:
            '5. In your estimate, what proportion of PLHIV visiting your ART Centre experience significant mental health or psychosocial concerns?',
          required: true,
          options: [
            { id: 'less_than_10', label: 'Less than 10%' },
            { id: '10_to_25', label: '10% to 25%' },
            { id: '26_to_50', label: '26% to 50%' },
            { id: 'more_than_50', label: 'More than 50%' },
            { id: 'unsure', label: 'Unsure / Unable to estimate' },
          ],
        },
        {
          id: 'q6_conditions',
          type: 'multi',
          label:
            '6. Which mental health conditions or psychosocial concerns are frequently encountered among PLHIV at your ART Centre? (Select all that apply)',
          required: true,
          otherSpecifyForOptionId: 'other',
          options: [
            {
              id: 'depression',
              label: 'Depression / Low mood / Loss of interest',
            },
            {
              id: 'anxiety',
              label: 'Anxiety / Panic / Excessive worry',
            },
            {
              id: 'suicide_risk',
              label: 'Suicidal ideation / Self-harm risk',
            },
            {
              id: 'alcohol_use',
              label: 'Alcohol use disorder / Harmful alcohol use',
            },
            {
              id: 'substance_use',
              label: 'Substance / Drug use disorder (illicit or non-prescription)',
            },
            {
              id: 'severe_mental_disorders',
              label: 'Severe mental disorders / Psychosis',
            },
            {
              id: 'sleep_disorders',
              label: 'Sleep disturbances / Insomnia',
            },
            {
              id: 'cognitive_concerns',
              label: 'Cognitive impairment / Memory or concentration difficulties',
            },
            {
              id: 'grief_adjustment',
              label: 'Grief / Adjustment difficulties / Stigma-related distress',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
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
              id: 'none_of_selected',
              label: 'None of the selected concerns require expert/specialised support.',
            },
          ],
        },
        {
          id: 'q8_vulnerable_groups',
          type: 'multi',
          label:
            '8. Which specific groups or sub-populations of PLHIV have greater or distinct mental health needs at your facility? (Select all that apply)',
          required: true,
          otherSpecifyForOptionId: 'other',
          options: [
            {
              id: 'adolescents_young_plhiv',
              label: 'Adolescents and young PLHIV (10–24 years)',
            },
            {
              id: 'pregnant_postpartum_women',
              label: 'Pregnant and postpartum women living with HIV',
            },
            {
              id: 'key_populations',
              label: 'Key populations (FSW, MSM, TG persons, PWID)',
            },
            {
              id: 'elderly_plhiv',
              label: 'Elderly PLHIV (50+ years)',
            },
            {
              id: 'second_third_line_art',
              label: 'PLHIV on second-line or third-line ART regimens',
            },
            {
              id: 'unsuppressed_viral_load',
              label: 'PLHIV with unsuppressed viral load or treatment failure',
            },
            {
              id: 'co_infections',
              label: 'PLHIV with TB or other opportunistic co-infections',
            },
            {
              id: 'orphan_vulnerable_children',
              label: 'Orphans and vulnerable children affected by HIV',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
        },
        {
          id: 'q9_care_journey_points',
          type: 'multi',
          label:
            '9. At which points in the HIV care journey do mental health concerns most critically require attention at your ART Centre? (Select all that apply)',
          required: true,
          otherSpecifyForOptionId: 'other',
          options: [
            {
              id: 'pre_post_test_counselling',
              label: 'At HIV diagnosis / Pre- and post-test counselling',
            },
            {
              id: 'art_initiation',
              label: 'At ART initiation / Baseline preparation',
            },
            {
              id: 'early_treatment_followup',
              label: 'During early treatment follow-up (first 6 months)',
            },
            {
              id: 'routine_refills',
              label: 'During routine ART refill visits / Long-term maintenance',
            },
            {
              id: 'viral_load_monitoring',
              label: 'At viral load monitoring / Suspected viral failure',
            },
            {
              id: 'regimen_switch',
              label: 'During regimen switch to second- or third-line ART',
            },
            {
              id: 'loss_to_followup_tracking',
              label: 'During tracking and re-engagement of clients lost to follow-up (LTFU)',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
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
        'Severity ratings of mental health impact on treatment adherence, viral suppression, retention, and quality of life.',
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
        },
      ],
    },

    // Section 4: Identification, Screening and Risk Response
    {
      id: 'section_4_screening_risk',
      title: 'Section 4: Identification, Screening and Risk Response',
      description:
        'Current screening tools, clinical identification approaches, and staff confidence levels.',
      questions: [
        {
          id: 'q11_identification_approaches',
          type: 'multi',
          label:
            '11. How are mental health or psychosocial concerns currently identified among PLHIV at your ART Centre? (Select all that apply)',
          required: true,
          otherSpecifyForOptionId: 'other',
          options: [
            {
              id: 'routine_counselling_observation',
              label: 'Routine observation and exploration during adherence counselling',
            },
            {
              id: 'doctor_clinical_consultation',
              label: 'Clinical consultation and examination by the Medical Officer',
            },
            {
              id: 'client_self_disclosure',
              label: 'Spontaneous self-disclosure or help-seeking by the client/caregiver',
            },
            {
              id: 'structured_screening_tools',
              label: 'Structured screening using standardised questionnaires/tools',
            },
            {
              id: 'peer_educator_community_referral',
              label: 'Identification and referral by Care & Support Centres (CSC) or peer educators',
            },
            {
              id: 'no_formal_approach',
              label: 'No formal or systematic identification approach is currently in place',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
        },
        {
          id: 'q12_screening_tools',
          type: 'multi',
          label:
            '12. Which structured screening tools (if any) are currently used at your ART Centre? (Select all that apply)',
          required: true,
          exclusiveOptionIds: ['no_structured_tool'],
          otherSpecifyForOptionId: 'other',
          options: [
            {
              id: 'phq2_phq9',
              label: 'Patient Health Questionnaire (PHQ-2 / PHQ-9) for depression',
            },
            {
              id: 'gad7',
              label: 'Generalized Anxiety Disorder scale (GAD-7)',
            },
            {
              id: 'audit_cage',
              label: 'Alcohol use screening tool (AUDIT / AUDIT-C / CAGE)',
            },
            {
              id: 'dast_assist',
              label: 'Substance use screening tool (DAST / ASSIST)',
            },
            {
              id: 'columbia_suicide_scale',
              label: 'Suicide risk screening tool / Protocol (e.g. C-SSRS)',
            },
            {
              id: 'no_structured_tool',
              label: 'No structured or standardised screening tool is currently used',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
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
        },
      ],
    },

    // Section 5: Existing Services and Referral Systems
    {
      id: 'section_5_services_referrals',
      title: 'Section 5: Existing Services and Referral Systems',
      description:
        'Adequacy of current mental health services, referral pathways, feedback mechanisms, and destinations.',
      questions: [
        {
          id: 'q14_service_adequacy',
          type: 'single',
          label:
            '14. How would you describe the overall adequacy of available mental health services for PLHIV connected to your ART Centre?',
          required: true,
          options: [
            {
              id: 'completely_adequate',
              label: 'Completely adequate — all mental health needs are met effectively',
            },
            {
              id: 'moderately_adequate',
              label: 'Moderately adequate — basic needs are met but specialised care is limited',
            },
            {
              id: 'partially_adequate',
              label: 'Partially adequate — significant gaps exist for most mental health needs',
            },
            {
              id: 'inadequate',
              label: 'Inadequate — very minimal or no dedicated services available',
            },
            {
              id: 'unable_to_assess',
              label: 'Unable to assess / Not sure',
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
              label:
                'Formal, documented referral pathway with established linkages (e.g., SOP, designated focal person)',
            },
            {
              id: 'informal_ad_hoc_pathway',
              label:
                'Informal / ad-hoc referral based on personal contacts or case-by-case requests',
            },
            {
              id: 'no_referral_pathway',
              label: 'No established referral pathway or mechanism exists',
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
              id: 'always_or_almost_always',
              label: 'Always or almost always (75%–100% of referrals)',
            },
            {
              id: 'often',
              label: 'Often (50%–74% of referrals)',
            },
            {
              id: 'sometimes',
              label: 'Sometimes (25%–49% of referrals)',
            },
            {
              id: 'rarely_or_never',
              label: 'Rarely or never (<25% of referrals)',
            },
            {
              id: 'not_applicable_no_referrals',
              label: 'Not applicable — no referrals are made',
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
          otherSpecifyForOptionId: 'other',
          options: [
            {
              id: 'district_hospital_psychiatry',
              label: 'Psychiatry department at District Hospital',
            },
            {
              id: 'medical_college_psychiatry',
              label: 'Psychiatry department at Medical College / Tertiary Hospital',
            },
            {
              id: 'dmhp_clinic',
              label:
                'District Mental Health Programme (DMHP) clinic / Community Health Centre (CHC)',
            },
            {
              id: 'tele_manas',
              label: 'Tele-MANAS national helpline (14416 / 1800-891-4416)',
            },
            {
              id: 'private_psychiatrist',
              label: 'Private psychiatrist / Private mental health clinic',
            },
            {
              id: 'ngo_deaddiction_counselling',
              label: 'NGO / Community-based de-addiction or counselling centre',
            },
            {
              id: 'no_referral_available',
              label: 'No referral destination is currently available.',
            },
            {
              id: 'other',
              label: 'Other (Please specify)',
            },
          ],
        },
        {
          id: 'q18_primary_destination',
          type: 'single',
          label:
            '18. Among the referral destinations selected in Question 17, which is your PRIMARY / most frequently used pathway?',
          required: true,
          carryForwardFrom: 'q17_referral_destinations',
          visibleWhen: [
            {
              field: 'q17_referral_destinations',
              operator: 'excludes',
              value: 'no_referral_available',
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
        'Please provide three actionable recommendations to strengthen mental health integration within ART services (e.g. policy, programme, service-delivery, workforce, financing, screening, referral, or coordination).',
      questions: [
        {
          id: 'q19_rec1',
          type: 'text',
          label: '19.1 Recommendation 1',
          required: true,
        },
        {
          id: 'q19_rec2',
          type: 'text',
          label: '19.2 Recommendation 2',
          required: true,
        },
        {
          id: 'q19_rec3',
          type: 'text',
          label: '19.3 Recommendation 3',
          required: true,
        },
      ],
    },
  ],
};
