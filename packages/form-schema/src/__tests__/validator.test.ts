import { describe, it, expect } from 'vitest';
import { validateFormDefinition, validateFormConsistency } from '../validator';
import type { FormDefinitionInput } from '../validator';

describe('Form Schema Validator', () => {
  const validForm: FormDefinitionInput = {
    formId: 'art-centre-survey-v1',
    version: '1.0.0',
    title: 'ART Centre Mental Health Survey',
    description: 'Assessment of mental health integration',
    publishedAt: '2026-08-20T00:00:00.000Z',
    status: 'published',
    sections: [
      {
        id: 'sec_consent',
        title: 'Consent',
        questions: [
          {
            id: 'consent',
            type: 'single',
            label: 'Do you agree to participate?',
            required: true,
            options: [
              { id: 'agree', label: 'I agree' },
              { id: 'decline', label: 'I do not agree' },
            ],
          },
        ],
      },
      {
        id: 'sec_profile',
        title: 'Facility Profile',
        questions: [
          {
            id: 'q1_state',
            type: 'select',
            label: 'State',
            required: true,
          },
          {
            id: 'q4_role',
            type: 'single',
            label: 'Your Role',
            required: true,
            otherSpecifyForOptionId: 'other',
            options: [
              { id: 'doctor', label: 'Medical Officer / Doctor' },
              { id: 'counsellor', label: 'ART Counsellor' },
              { id: 'other', label: 'Other' },
            ],
          },
        ],
      },
    ],
  };

  it('validates a correct form definition', () => {
    const result = validateFormDefinition(validForm);
    expect(result.success).toBe(true);
    expect(result.data?.formId).toBe('art-centre-survey-v1');
  });

  it('fails validation on missing required fields', () => {
    const invalid = { ...validForm, formId: '' };
    const result = validateFormDefinition(invalid);
    expect(result.success).toBe(false);
  });

  describe('validateFormConsistency', () => {
    it('passes for a valid consistent form', () => {
      const issues = validateFormConsistency(validForm);
      expect(issues).toEqual([]);
    });

    it('catches duplicate question IDs', () => {
      const formWithDuplicates: FormDefinitionInput = {
        ...validForm,
        sections: [
          ...validForm.sections,
          {
            id: 'sec_extra',
            title: 'Extra',
            questions: [
              {
                id: 'consent', // duplicate!
                type: 'single',
                label: 'Duplicate Consent',
                required: true,
              },
            ],
          },
        ],
      };
      const issues = validateFormConsistency(formWithDuplicates);
      expect(issues).toContain('Duplicate question ID: "consent"');
    });

    it('catches invalid carryForwardFrom references', () => {
      const formWithBadCarry: FormDefinitionInput = {
        ...validForm,
        sections: [
          {
            id: 'sec1',
            title: 'Section 1',
            questions: [
              {
                id: 'q7',
                type: 'multi',
                label: 'Priorities',
                required: true,
                carryForwardFrom: 'non_existent_q6',
              },
            ],
          },
        ],
      };
      const issues = validateFormConsistency(formWithBadCarry);
      expect(issues.some((i) => i.includes('carryForwardFrom "non_existent_q6"'))).toBe(true);
    });

    it('catches invalid exclusiveOptionIds not in options list', () => {
      const formWithBadExclusive: FormDefinitionInput = {
        ...validForm,
        sections: [
          {
            id: 'sec1',
            title: 'Section 1',
            questions: [
              {
                id: 'q12',
                type: 'multi',
                label: 'Barriers',
                required: true,
                options: [{ id: 'lack_of_time', label: 'Lack of time' }],
                exclusiveOptionIds: ['none_of_above'], // not in options!
              },
            ],
          },
        ],
      };
      const issues = validateFormConsistency(formWithBadExclusive);
      expect(issues.some((i) => i.includes('exclusiveOptionId "none_of_above"'))).toBe(true);
    });

    it('catches matrix question missing matrix config', () => {
      const formWithBadMatrix: FormDefinitionInput = {
        ...validForm,
        sections: [
          {
            id: 'sec1',
            title: 'Section 1',
            questions: [
              {
                id: 'q10',
                type: 'matrix',
                label: 'Impacts',
                required: true,
                // matrix is missing!
              },
            ],
          },
        ],
      };
      const issues = validateFormConsistency(formWithBadMatrix);
      expect(issues.some((i) => i.includes('missing matrix row/column'))).toBe(true);
    });
  });
});
