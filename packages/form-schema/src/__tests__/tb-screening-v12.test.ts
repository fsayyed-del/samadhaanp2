import { describe, it, expect } from 'vitest';
import {
  TBScreeningSurveyV12,
  TB_CHOICE_LISTS,
  calculateUniqueId,
} from '../definitions/tb-screening-v12';
import {
  ROLE_CATALOGUE,
  canRoleWriteField,
  validatePayloadRolePermissions,
} from '../permissions';

describe('Samadhaan Phase 2 TB Screening Form Schema (Version 12)', () => {
  it('should define all 10 authoritative groups from the Kobo XLSForm', () => {
    expect(TBScreeningSurveyV12.groups).toHaveLength(10);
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

  it('should provide multilingual labels in English, Hindi, Gujarati, and Marathi', () => {
    const consentGroup = TBScreeningSurveyV12.groups.find((g) => g.name === 'grp_consent');
    expect(consentGroup).toBeDefined();
    expect(consentGroup?.label.en).toContain('Consent');
    expect(consentGroup?.label.hi).toContain('सहमति');
    expect(consentGroup?.label.gu).toContain('સહમતિ');
    expect(consentGroup?.label.mr).toContain('संमती');

    const consentField = consentGroup?.fields.find((f) => f.name === 'consent_obtained');
    expect(consentField?.label?.en).toBe('Verbal consent obtained from inmate?');
    expect(consentField?.label?.hi).toBe('क्या कैदी से मौखिक सहमति ली गई?');
    expect(consentField?.label?.gu).toBe('કેદીની મૌખિક સંમતિ મળી?');
    expect(consentField?.label?.mr).toBe('कैद्याची तोंडी संमती मिळाली?');
  });

  it('should correctly calculate Unique ID following the XLSForm formula', () => {
    const fixedDate = new Date('2026-08-22T14:30:45Z');
    const uniqueId = calculateUniqueId('gujarat', 'ahmedabad', 'CJ', fixedDate);
    // Gujarat -> GJ, Ahmedabad -> AH, Facility -> CJ, Date formatted
    expect(uniqueId).toMatch(/^GJAHCJ\d{14}$/);
    expect(uniqueId.startsWith('GJAHCJ')).toBe(true);

    const mhId = calculateUniqueId('maharashtra', 'pune', 'DJ', fixedDate);
    expect(mhId.startsWith('MHPU DJ'.replace(' ', ''))).toBe(true);

    const mpId = calculateUniqueId('madhya_pradesh', 'indore', 'SJ', fixedDate);
    expect(mpId.startsWith('MPINSJ')).toBe(true);
  });

  it('should contain complete choice lists with state filters for cascading dropdowns', () => {
    expect(TB_CHOICE_LISTS.qp6ix67).toBeDefined(); // States
    expect(TB_CHOICE_LISTS.districts_list).toBeDefined(); // Districts

    const gujaratDistricts = TB_CHOICE_LISTS.districts_list.filter(
      (d) => d.stateFilter === 'gujarat'
    );
    expect(gujaratDistricts.length).toBeGreaterThanOrEqual(30);
    expect(gujaratDistricts.some((d) => d.id === 'ahmedabad')).toBe(true);
    expect(gujaratDistricts.some((d) => d.id === 'surat')).toBe(true);
    expect(gujaratDistricts.some((d) => d.id === 'other_gujarat')).toBe(true);

    const maharashtraDistricts = TB_CHOICE_LISTS.districts_list.filter(
      (d) => d.stateFilter === 'maharashtra'
    );
    expect(maharashtraDistricts.some((d) => d.id === 'pune')).toBe(true);
    expect(maharashtraDistricts.some((d) => d.id === 'nagpur')).toBe(true);
  });

  it('should define exactly two operational user groups: coordinator and spm_me', () => {
    expect(ROLE_CATALOGUE.coordinator).toBeDefined();
    expect(ROLE_CATALOGUE.coordinator.label).toBe('Prison Coordinator / Peer Volunteer');
    expect(ROLE_CATALOGUE.coordinator.isFieldOperational).toBe(true);

    expect(ROLE_CATALOGUE.spm_me).toBeDefined();
    expect(ROLE_CATALOGUE.spm_me.label).toBe('SPM / M&E');
    expect(ROLE_CATALOGUE.spm_me.isFieldOperational).toBe(true);

    expect(ROLE_CATALOGUE.administrator).toBeDefined();
    expect(ROLE_CATALOGUE.administrator.isFieldOperational).toBe(false);

    expect(ROLE_CATALOGUE.reporting_viewer).toBeDefined();
    expect(ROLE_CATALOGUE.reporting_viewer.isFieldOperational).toBe(false);
  });

  it('should enforce role-based field write permissions', () => {
    // Coordinator can write Phase 1 fields
    expect(canRoleWriteField('coordinator', 'inmate_name')).toBe(true);
    expect(canRoleWriteField('coordinator', 'symptoms_10s')).toBe(true);
    expect(canRoleWriteField('coordinator', 'xray_result')).toBe(true);
    expect(canRoleWriteField('coordinator', 'Serial_Number')).toBe(true);

    // Coordinator CANNOT write Phase 2 follow-up fields
    expect(canRoleWriteField('coordinator', 'tb_diagnosed')).toBe(false);
    expect(canRoleWriteField('coordinator', 'att_start_date')).toBe(false);
    expect(canRoleWriteField('coordinator', 'treatment_regimen')).toBe(false);
    expect(canRoleWriteField('coordinator', 'outcome_status')).toBe(false);
    expect(canRoleWriteField('coordinator', 'sputum_sample_id')).toBe(false);

    // SPM / M&E can write Phase 2 fields
    expect(canRoleWriteField('spm_me', 'tb_diagnosed')).toBe(true);
    expect(canRoleWriteField('spm_me', 'att_start_date')).toBe(true);
    expect(canRoleWriteField('spm_me', 'treatment_regimen')).toBe(true);
    expect(canRoleWriteField('spm_me', 'outcome_status')).toBe(true);
    expect(canRoleWriteField('spm_me', 'sputum_sample_id')).toBe(true);
  });

  it('should reject coordinators attempting Phase 2 mutations or Sheet import approvals', () => {
    const phase2Payload = {
      tb_diagnosed: 'yes',
      att_start_date: '2026-08-22',
      treatment_regimen: '4FDC',
    };

    const coordResult = validatePayloadRolePermissions(
      'coordinator',
      phase2Payload,
      'phase2_followup'
    );
    expect(coordResult.valid).toBe(false);
    expect(coordResult.unauthorizedFields).toContain('tb_diagnosed');
    expect(coordResult.unauthorizedFields).toContain('att_start_date');

    const spmResult = validatePayloadRolePermissions(
      'spm_me',
      phase2Payload,
      'phase2_followup'
    );
    expect(spmResult.valid).toBe(true);
    expect(spmResult.unauthorizedFields).toHaveLength(0);
  });
});
