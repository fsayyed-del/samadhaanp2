import { describe, it, expect } from 'vitest';
import { TBScreeningSurveyV12, TB_CHOICE_LISTS, calculateUniqueId } from '../index';

describe('Kobo Literal XLSForm Field Mapping and Parity Verification', () => {
  it('Verify exact 10 survey groups and metadata parity', () => {
    expect(TBScreeningSurveyV12.formId).toBe('tb_screening_phase2');
    expect(TBScreeningSurveyV12.version).toBe('12');
    expect(TBScreeningSurveyV12.groups.length).toBe(10);

    const groupNames = TBScreeningSurveyV12.groups.map((g) => g.name);
    expect(groupNames).toEqual([
      'grp_consent',
      'grp_screening',
      'grp_identity',
      'grp_demo',
      'grp_address',
      'grp_tb',
      'grp_referral',
      'grp_hiv',
      'grp_reg',
      'grp_confirm',
    ]);
  });

  it('Verify literal field definitions and constraints across all groups', () => {
    // 1. Consent Group
    const grp1 = TBScreeningSurveyV12.groups[0];
    expect(grp1.fields.some((f) => f.name === 'consent_obtained' && f.required === true)).toBe(true);

    // 2. Screening Group
    const grp2 = TBScreeningSurveyV12.groups[1];
    const serialField = grp2.fields.find((f) => f.name === 'Serial_Number');
    expect(serialField?.type).toBe('integer');
    expect(serialField?.constraint).toBe('. > 0');
    expect(serialField?.required).toBe(true);

    const stateField = grp2.fields.find((f) => f.name === 'screening_state');
    expect(stateField?.choiceList).toBe('qp6ix67');

    const distField = grp2.fields.find((f) => f.name === 'screening_district');
    expect(distField?.choiceList).toBe('districts_list');

    // 3. Identity Group
    const grp3 = TBScreeningSurveyV12.groups[2];
    expect(grp3.fields.some((f) => f.name === 'inmate_name' && f.required === true)).toBe(true);
    expect(grp3.fields.some((f) => f.name === 'inmate_type' && f.choiceList === 'zr31w39')).toBe(true);
    expect(grp3.fields.some((f) => f.name === 'father_husband_name' && f.required === true)).toBe(true);

    // 4. Demographics Group
    const grp4 = TBScreeningSurveyV12.groups[3];
    const ageField = grp4.fields.find((f) => f.name === 'age');
    expect(ageField?.constraint).toBe('. >= 0 and . <= 120');
    expect(ageField?.required).toBe(true);

    const sexField = grp4.fields.find((f) => f.name === 'sex');
    expect(sexField?.choiceList).toBe('uy7wx80');

    // 5. Address Group
    const grp5 = TBScreeningSurveyV12.groups[4];
    expect(grp5.fields.some((f) => f.name === 'address_city' && f.required === true)).toBe(true);
    expect(grp5.fields.some((f) => f.name === 'address_country' && f.choiceList === 'country_list')).toBe(true);

    // 6. TB Group (X-ray & Symptoms)
    const grp6 = TBScreeningSurveyV12.groups[5];
    const xrayField = grp6.fields.find((f) => f.name === 'xray_result');
    expect(xrayField?.choiceList).toBe('bg4cn19');
    expect(xrayField?.required).toBe(true);

    const symField = grp6.fields.find((f) => f.name === 'symptoms_10s');
    expect(symField?.type).toBe('select_multiple');
    expect(symField?.choiceList).toBe('oq8ua69');

    // 8. HIV Group
    const grp8 = TBScreeningSurveyV12.groups[7];
    const hivField = grp8.fields.find((f) => f.name === 'hiv_status');
    expect(hivField?.choiceList).toBe('lc95g29');

    // 9. Registration & Unique ID Calculation (in Screening Group per XLSForm)
    const uidField = grp2.fields.find((f) => f.name === 'unique_id');
    expect(uidField?.type).toBe('calculate');
    expect(uidField?.calculation).toContain('concat(if(${screening_state}');
  });

  it('Verify dynamic Unique ID formula literal evaluation', () => {
    // Gujarat, Ahmedabad, Central Jail -> GJ + AH + CJ + timestamp
    const uid = calculateUniqueId('gujarat', 'ahmedabad', 'CJ');
    expect(uid.startsWith('GJAHCJ')).toBe(true);
    expect(uid.length).toBe(20);

    // Maharashtra, Pune, District Jail -> MH + PU + DJ + timestamp
    const uid2 = calculateUniqueId('maharashtra', 'pune', 'DJ');
    expect(uid2.startsWith('MHPUDJ')).toBe(true);

    // Madhya Pradesh, Bhopal, Central Jail -> MP + BH + CJ + timestamp
    const uid3 = calculateUniqueId('madhya_pradesh', 'bhopal', 'CJ');
    expect(uid3.startsWith('MPBHCJ')).toBe(true);
  });
});
