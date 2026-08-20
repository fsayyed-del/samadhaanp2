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
          datasetId: DefaultLookupDataset.datasetId,
          version: DefaultLookupDataset.version,
          publishedAt: DefaultLookupDataset.publishedAt,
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

    let centres = dataset.artCentres.filter(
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
      const match = dataset.artCentres.find((a) => a.id === artcVal || a.name === artcVal);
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

    // 5. Q5 Prevalence
    const prevLabels: Record<string, string> = {
      very_common: 'Very common (81–100%)',
      moderately_common: 'Moderately common (41–60%)',
      common: 'Common (61–80%)',
      uncommon: 'Uncommon (21–40%)',
      rare: 'Rare (1–20%)',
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
      alcohol_substance_disorders: 'Alcohol or substance use disorders',
      suicidal_ideation_attempts: 'Suicidal ideation or self-harm attempts',
      severe_mental_disorders: 'Severe mental disorders (e.g. Psychosis, Bipolar disorder)',
      adjustment_grief_stigma: 'Adjustment issues, grief, or severe stigma-related distress',
      cognitive_impairment_dementia: 'Cognitive impairment or HIV-associated neurocognitive disorders (HAND)',
      sleep_disorders: 'Sleep disorders / Chronic insomnia',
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
      adolescents_young_adults: 'Adolescents and young adults (10–24 years)',
      pregnant_postpartum_women: 'Pregnant and postpartum women',
      female_sex_workers: 'Female sex workers (FSW)',
      men_who_have_sex_with_men: 'Men who have sex with men (MSM)',
      transgender_persons: 'Transgender and non-binary individuals',
      people_who_inject_drugs: 'People who inject drugs (PWID)',
      migrants_mobile_populations: 'Migrant and seasonal mobile workers',
      elderly_people_living_with_hiv: 'Older adults living with HIV (50+ years)',
      key_populations: 'Key populations (general)',
      other: otherSpecifyValues.q8_vulnerable_groups || 'Other Vulnerable Groups',
    };
    if (Array.isArray(answers.q8_vulnerable_groups)) {
      labels.q8_vulnerable_groups = answers.q8_vulnerable_groups.map((g: string) => groupLabels[g] || g);
    }

    // 9. Q9 Care Journey Points
    const journeyLabels: Record<string, string> = {
      art_initiation_early_phase: 'At ART initiation / early treatment phase (first 6 months)',
      routine_long_term_care: 'During routine long-term follow-up visits',
      treatment_failure_regimen_switch: 'During suspected/confirmed treatment failure or regimen switches',
      loss_to_follow_up_re_engagement: 'At re-engagement following loss-to-follow-up (LTFU)',
      disclosure_relationship_crisis: 'Following HIV status disclosure or domestic/relationship crises',
      treatment_milestones_annual: 'At annual review / clinical milestone visits',
      other: otherSpecifyValues.q9_care_journey_points || 'Other Care Journey Points',
    };
    if (Array.isArray(answers.q9_care_journey_points)) {
      labels.q9_care_journey_points = answers.q9_care_journey_points.map((j: string) => journeyLabels[j] || j);
    }

    // 10. Q11 Identification Approaches
    const approachLabels: Record<string, string> = {
      routine_clinical_enquiry_doctor: 'Routine clinical enquiry by a doctor',
      assessment_by_art_counsellor: 'Structured psychosocial assessment by an ART Counsellor',
      standardised_screening_tool: 'Standardised screening tool administered at triage',
      patient_self_report_spontaneous: 'Spontaneous patient self-report of symptoms',
      informal_observation: 'Informal observation of distress or behaviour during clinic visit',
      referral_from_community_cadres: 'Referral/flag from community cadres (Care Coordinators, ORWs)',
      family_caregiver_report: 'Report or concern raised by family member or caregiver',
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
      gad_7: 'GAD-7',
      audit: 'AUDIT / AUDIT-C (Alcohol Use)',
      dast_10: 'DAST-10 (Drug Abuse Screening)',
      ghq_12: 'GHQ-12',
      cess_d: 'CES-D',
      cage: 'CAGE Questionnaire',
      srq_20: 'SRQ-20',
      no_formal_tool_used: 'No formal standardised screening tool used',
      other: otherSpecifyValues.q12_screening_tools || 'Other Screening Tools',
    };
    if (Array.isArray(answers.q12_screening_tools)) {
      labels.q12_screening_tools = answers.q12_screening_tools.map((t: string) => toolLabels[t] || t);
    }

    // 12. Q14 Service Adequacy
    const adequacyLabels: Record<string, string> = {
      very_adequate: 'Very adequate — fully meets patient needs',
      adequate: 'Adequate — generally meets the needs of patients',
      partially_adequate: 'Partially adequate — major service gaps remain',
      inadequate: 'Inadequate — does not meet mental health needs',
      completely_inadequate: 'Completely inadequate — no meaningful mental health services available',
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
