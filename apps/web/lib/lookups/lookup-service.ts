import { db } from '../db/database';
import { DefaultLookupDataset } from './fixtures';
import type { LookupDatasetResponse, ArtCentreLookupItem } from '@aff/contracts';

export class LookupService {
  private static cachedDataset: LookupDatasetResponse | null = null;

  /**
   * Initialize lookup dataset in IndexedDB if not already present or outdated.
   */
  static async initialize(): Promise<void> {
    try {
      const recordKey = `${DefaultLookupDataset.datasetId}:${DefaultLookupDataset.version}`;
      const existing = await db.lookupDatasets.get(recordKey);

      if (!existing || existing.data.version !== DefaultLookupDataset.version) {
        await db.lookupDatasets.put({
          id: recordKey,
          datasetId: DefaultLookupDataset.datasetId || 'art-centres-national',
          version: DefaultLookupDataset.version || '1.0.0',
          publishedAt: DefaultLookupDataset.publishedAt || new Date().toISOString(),
          data: DefaultLookupDataset,
          downloadedAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.warn('[LookupService] IndexedDB init warning, using memory fallback:', err);
    }
  }

  /**
   * Get active lookup dataset.
   */
  static async getDataset(datasetId = 'art-centres-national', version?: string): Promise<LookupDatasetResponse> {
    if (this.cachedDataset && (!version || this.cachedDataset.version === version)) {
      return this.cachedDataset;
    }

    try {
      if (version) {
        const record = await db.lookupDatasets.get(`${datasetId}:${version}`);
        if (record) {
          this.cachedDataset = record.data;
          return record.data;
        }
      } else {
        const latest = await db.lookupDatasets
          .where('datasetId')
          .equals(datasetId)
          .first();
        if (latest && latest.data?.version === DefaultLookupDataset.version) {
          this.cachedDataset = latest.data;
          return latest.data;
        }
      }
    } catch (err) {
      console.warn('[LookupService] Error reading from DB, using default fixture:', err);
    }

    this.cachedDataset = DefaultLookupDataset;
    return DefaultLookupDataset;
  }

  /**
   * Get all States and Union Territories.
   */
  static async getStates(): Promise<Array<{ id: string; name: string }>> {
    const dataset = await this.getDataset();
    return dataset.states;
  }

  /**
   * Get Districts filtered by selected State.
   * Matches by state ID or state name.
   */
  static async getDistricts(stateId?: string): Promise<Array<{ id: string; name: string; stateId: string }>> {
    if (!stateId) return [];
    const dataset = await this.getDataset();
    const query = stateId.trim().toLowerCase();

    // Match state by id or name
    const matchedState = dataset.states.find(
      (s) => s.id.toLowerCase() === query || s.name.toLowerCase() === query,
    );
    const targetStateId = matchedState ? matchedState.id : stateId;

    if (targetStateId === 'state_other') {
      return [
        {
          id: 'dist_other',
          name: 'Other District (Please specify)',
          stateId: 'state_other',
        },
      ];
    }

    let dists = dataset.districts.filter(
      (d) => d.stateId.toLowerCase() === targetStateId.toLowerCase(),
    );

    // Fallback: if no districts matched direct stateId, match case-insensitively
    if (dists.length === 0) {
      dists = dataset.districts.filter(
        (d) =>
          d.stateId.toLowerCase().includes(query) ||
          (matchedState && d.stateId.toLowerCase() === matchedState.id.toLowerCase()),
      );
    }

    // Always ensure an "Other District" option exists
    const hasOther = dists.some((d) => d.id.includes('other'));
    if (!hasOther) {
      const stateName = matchedState ? matchedState.name : 'State';
      dists = [
        ...dists,
        {
          id: `dist_other_${targetStateId}`,
          name: `Other District in ${stateName} (Please specify)`,
          stateId: targetStateId,
        },
      ];
    }

    return dists;
  }

  /**
   * Get ART Centres filtered by selected District.
   * Matches by district ID or district name.
   */
  static async getArtCentres(districtId?: string): Promise<ArtCentreLookupItem[]> {
    if (!districtId) return [];
    const dataset = await this.getDataset();
    const query = districtId.trim().toLowerCase();

    // Match district by id, name, or suffix
    const matchedDistrict = dataset.districts.find(
      (d) =>
        d.id.toLowerCase() === query ||
        d.name.toLowerCase() === query ||
        d.id.toLowerCase().endsWith(`_${query}`) ||
        query.endsWith(`_${d.id.toLowerCase()}`),
    );
    const targetDistrictId = matchedDistrict ? matchedDistrict.id : districtId;

    if (targetDistrictId === 'dist_other' || targetDistrictId.startsWith('dist_other_')) {
      return [
        {
          id: 'artc_other',
          name: 'Other / Not Listed ART Centre (Please specify)',
          stateId: matchedDistrict?.stateId || '',
          stateName: '',
          districtId: targetDistrictId,
          districtName: matchedDistrict?.name || 'Other District',
          facilityType: 'Other',
          active: true,
        },
      ];
    }

    let centres = (dataset.artCentres || []).filter(
      (c) =>
        (c.districtId.toLowerCase() === targetDistrictId.toLowerCase() ||
          (matchedDistrict && c.districtId.toLowerCase() === matchedDistrict.id.toLowerCase()) ||
          c.districtName.toLowerCase().includes(query) ||
          query.includes(c.districtName.toLowerCase())) &&
        c.active !== false,
    );

    // Always ensure an "Other / Not Listed ART Centre" option exists
    const hasOther = centres.some((c) => c.id.includes('other') || c.id.includes('not_listed'));
    if (!hasOther) {
      const distName = matchedDistrict ? matchedDistrict.name : 'District';
      centres = [
        ...centres,
        {
          id: `artc_other_${targetDistrictId}`,
          name: `Other / Not Listed ART Centre in ${distName} (Please specify)`,
          stateId: matchedDistrict?.stateId || '',
          stateName: '',
          districtId: targetDistrictId,
          districtName: distName,
          facilityType: 'Other / Private / NGO',
          active: true,
        },
      ];
    }

    return centres;
  }

  /**
   * Resolve exact human-readable display labels for all answered fields in a submission.
   */
  static resolveAnswerLabels(
    answers: Record<string, any>,
    otherSpecifyValues: Record<string, string> = {},
  ): Record<string, string | string[]> {
    const dataset = this.cachedDataset || DefaultLookupDataset;
    const labels: Record<string, string | string[]> = {};

    // 1. State / UT
    const stateVal = answers.q1_state || otherSpecifyValues.q1_state;
    if (stateVal) {
      const match = dataset.states.find(
        (s) => s.id === stateVal || s.name.toLowerCase() === String(stateVal).toLowerCase(),
      );
      labels.q1_state = match ? match.name : String(stateVal);
    }

    // 2. District
    const distVal = answers.q2_district || otherSpecifyValues.q2_district;
    if (distVal) {
      const match = dataset.districts.find(
        (d) =>
          d.id === distVal ||
          d.name.toLowerCase() === String(distVal).toLowerCase() ||
          d.id.endsWith(`_${distVal}`) ||
          String(distVal).endsWith(`_${d.id}`),
      );
      labels.q2_district = match ? match.name : String(distVal).replace(/^dist_(state_[a-z]+_)?/i, '').replace(/_/g, ' ');
    }

    // 3. ART Centre
    const artcVal = answers.q3_art_centre || otherSpecifyValues.q3_art_centre;
    if (artcVal) {
      const match = (dataset.artCentres || []).find((a) => a.id === artcVal || a.name === artcVal);
      labels.q3_art_centre = match ? match.name : String(artcVal);
    }

    // 4. Role
    const roleLabels: Record<string, string> = {
      smo_mo: 'Doctor (SMO/MO)',
      doctor: 'Doctor (SMO/MO)',
      staff_nurse: 'Staff Nurse',
      counsellor: 'ART Counsellor',
      data_manager: 'Data Manager',
      pharmacist: 'Pharmacist / Pharmacy Officer',
      care_coordinator: 'Care Coordinator',
      peer_educator: 'Peer Educator',
      community_care_coordinator: 'Community Care Coordinator',
      lab_technician: 'Lab Technician',
      other: otherSpecifyValues.q4_role || 'Other Role',
    };
    if (answers.q4_role) {
      labels.q4_role = roleLabels[answers.q4_role] || String(answers.q4_role);
    }

    // 5. Q5 Prevalence (supports v1.0.0 and v1.1.0)
    const prevLabels: Record<string, string> = {
      very_common: 'Very common (More than 25%)',
      common: 'Common (6–25%)',
      uncommon: 'Uncommon (1–5%)',
      rare: 'Rare (Less than 1%)',
      unable_to_estimate: 'Unable to estimate',
      moderately_common: 'Moderately common (41–60%)',
      not_seen: 'Not seen / None (0%)',
      dont_know: 'Do not know / Unsure',
    };
    if (answers.q5_prevalence) {
      labels.q5_prevalence = prevLabels[answers.q5_prevalence] || String(answers.q5_prevalence);
    }

    // 6. Q6 Conditions
    const condLabels: Record<string, string> = {
      depression: 'Depression',
      anxiety_panic: 'Anxiety or panic disorders',
      schizophrenia: 'Schizophrenia',
      bipolar: 'Bipolar disorder',
      adhd: 'Attention-deficit/hyperactivity disorder (ADHD)',
      epilepsy: 'Epilepsy',
      dementia: "Dementia, including Alzheimer's disease",
      suicidal_thoughts: 'Suicidal thoughts or self-harm concerns',
      alcohol_substance_disorders: 'Alcohol and other substance-use disorders',
      stigma_discrimination: 'HIV-related stigma or discrimination',
      other: otherSpecifyValues.q6_conditions || 'Other Conditions',
    };
    if (Array.isArray(answers.q6_conditions)) {
      labels.q6_conditions = answers.q6_conditions.map((c: string) => condLabels[c] || c);
    }

    // 7. Q7 Specialised
    if (Array.isArray(answers.q7_specialised_support)) {
      labels.q7_specialised_support = answers.q7_specialised_support.map((c: string) => condLabels[c] || c);
    }

    // 8. Q8 Vulnerable Groups
    const groupLabels: Record<string, string> = {
      adolescents_young_adults: 'Adolescents and young adults',
      women: 'Women',
      men: 'Men',
      transgender_people: 'Transgender people',
      transgender_persons: 'Transgender and non-binary individuals',
      msm: 'Men who have sex with men (MSM)',
      men_who_have_sex_with_men: 'Men who have sex with men (MSM)',
      pwid: 'People who inject drugs (PWID)',
      people_who_inject_drugs: 'People who inject drugs (PWID)',
      sex_workers: 'Sex workers',
      female_sex_workers: 'Female sex workers (FSW)',
      migrants_mobile_populations: 'Migrants or mobile populations',
      newly_diagnosed_plhiv: 'Newly diagnosed PLHIV',
      long_term_art_clients: 'Long-term ART clients',
      clients_treatment_failure: 'Clients experiencing treatment failure',
      clients_advanced_hiv: 'Clients with advanced HIV disease',
      pregnant_postpartum_women: 'Pregnant or postpartum women',
      older_adults_50_plus: 'Older adults (50 years and above)',
      elderly_people_living_with_hiv: 'Older adults living with HIV (50+ years)',
      clients_experiencing_violence: 'Clients experiencing violence',
      other: otherSpecifyValues.q8_vulnerable_groups || 'Other Vulnerable Groups',
    };
    if (Array.isArray(answers.q8_vulnerable_groups)) {
      labels.q8_vulnerable_groups = answers.q8_vulnerable_groups.map((g: string) => groupLabels[g] || g);
    }

    // 9. Q9 Care Journey Points
    const journeyLabels: Record<string, string> = {
      at_after_hiv_diagnosis: 'At or immediately after HIV diagnosis',
      art_initiation_early_phase: 'ART initiation or early phase of ART',
      routine_long_term_care: 'Routine long-term HIV care',
      suspected_confirmed_failure: 'Suspected or confirmed treatment failure',
      treatment_failure_regimen_switch: 'During suspected/confirmed treatment failure or regimen switches',
      advanced_hiv_deterioration: 'Advanced HIV disease or clinical deterioration',
      pregnancy_postpartum_period: 'Pregnancy or postpartum period',
      adolescence_transition: 'Adolescence or transition to adult care',
      status_disclosure_events: 'HIV status disclosure-related events',
      disclosure_relationship_crisis: 'Following HIV status disclosure or domestic/relationship crises',
      major_crises: 'Major family, social, or economic crises',
      other: otherSpecifyValues.q9_care_journey_points || 'Other Care Journey Points',
    };
    if (Array.isArray(answers.q9_care_journey_points)) {
      labels.q9_care_journey_points = answers.q9_care_journey_points.map((j: string) => journeyLabels[j] || j);
    }

    // 10. Q11 Identification Approaches (supports v1.0.0 and v1.1.0)
    const approachLabels: Record<string, string> = {
      assessment_by_doctor_or_counsellor: 'Assessment by Doctor/Counsellor',
      structured_screening_tool: 'Routine use of a structured screening tool',
      client_self_report_unsolicited: 'Client self-report or unsolicited disclosure',
      no_routine_or_standardised_approach: 'No routine or standardised approach is in place',
      routine_clinical_enquiry_doctor: 'Routine clinical enquiry by a doctor',
      assessment_by_art_counsellor: 'Assessment by an ART Counsellor',
      routine_use_screening_tool: 'Routine use of a structured screening tool',
      formal_psychiatric_assessment: 'Formal psychiatric or mental health assessment',
      client_self_report: 'Client self-report or unsolicited disclosure',
      concerns_when_apparent: 'Concerns are identified only when they become apparent',
      no_routine_approach: 'No routine or standardised approach is in place',
      other: otherSpecifyValues.q11_identification_approaches || 'Other Approaches',
    };
    if (Array.isArray(answers.q11_identification_approaches)) {
      labels.q11_identification_approaches = answers.q11_identification_approaches.map(
        (a: string) => approachLabels[a] || a,
      );
    }

    // 11. Q12 Screening Tools
    const toolLabels: Record<string, string> = {
      phq_2: 'PHQ-2',
      phq_9: 'PHQ-9',
      gad_2: 'GAD-2',
      gad_7: 'GAD-7',
      audit: 'AUDIT',
      srq_20: 'SRQ-20',
      ghq: 'GHQ',
      none: 'None',
      other: otherSpecifyValues.q12_screening_tools || 'Other Screening Tools',
    };
    if (Array.isArray(answers.q12_screening_tools)) {
      labels.q12_screening_tools = answers.q12_screening_tools.map((t: string) => toolLabels[t] || t);
    }

    // 12. Q14 Service Adequacy (supports v1.0.0 and v1.1.0)
    const adequacyLabels: Record<string, string> = {
      adequate: 'Adequate',
      inadequate: 'Inadequate',
      no_services_available: 'No mental health services available',
      dont_know: 'I don’t know',
      highly_adequate: 'Highly adequate',
      unable_to_assess: 'Unable to assess',
    };
    if (answers.q14_service_adequacy) {
      labels.q14_service_adequacy = adequacyLabels[answers.q14_service_adequacy] || String(answers.q14_service_adequacy);
    }

    // 13. Q15 Referral Pathways
    const pathwayLabels: Record<string, string> = {
      formal_documented_pathway: 'Formal documented referral pathway exists',
      informal_ad_hoc: 'Informal ad-hoc referral based on personal contacts',
      no_referral_pathway: 'No referral pathway exists',
      unsure_of_pathway: 'Unsure of available referral pathways',
    };
    if (answers.q15_referral_pathways) {
      labels.q15_referral_pathways = pathwayLabels[answers.q15_referral_pathways] || String(answers.q15_referral_pathways);
    }

    // 14. Q16 Feedback Frequency
    const feedbackLabels: Record<string, string> = {
      always_received: 'Always received',
      frequently_received: 'Frequently received',
      sometimes_received: 'Sometimes received',
      rarely_received: 'Rarely received',
      never_received: 'Never received',
    };
    if (answers.q16_feedback_frequency) {
      labels.q16_feedback_frequency = feedbackLabels[answers.q16_feedback_frequency] || String(answers.q16_feedback_frequency);
    }

    // 15. Q17 Referral Destinations
    const destLabels: Record<string, string> = {
      dmhp_services: 'District Mental Health Programme (DMHP) services',
      medical_college_govt_hospital_psychiatry: 'Psychiatry Department at a Medical College or other government hospital',
      govt_deaddiction_centre: 'Government de-addiction centre or substance-use treatment service',
      private_psychiatrist_psychologist: 'Private psychiatrist or psychologist',
      ngo_cbo: 'NGO or Community-Based Organisation (CBO)',
      tele_mental_health_service: 'Tele-Mental Health Service (for example, Tele-MANAS)',
      no_referral_available: 'No referral destination is currently available',
      other: otherSpecifyValues.q17_referral_destinations || 'Other Referral Destination',
    };
    if (Array.isArray(answers.q17_referral_destinations)) {
      labels.q17_referral_destinations = answers.q17_referral_destinations.map((d: string) => destLabels[d] || d);
    }

    return labels;
  }
}
