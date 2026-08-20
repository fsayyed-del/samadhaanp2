import { describe, it, expect } from 'vitest';
import {
  evaluateVisibility,
  getVisibleQuestions,
  getCarryForwardOptions,
  applyExclusivity,
  validateQuestion,
  validateSection,
  validateForm,
} from '../evaluator';
import type { Question, FormSection, AnswerMap } from '../types';

describe('Form Rule Evaluator', () => {
  describe('evaluateVisibility', () => {
    it('returns true when condition is undefined', () => {
      expect(evaluateVisibility(undefined, {})).toBe(true);
    });

    it('evaluates atomic equals operator', () => {
      const condition = { field: 'q1', operator: 'equals' as const, value: 'option_a' };
      expect(evaluateVisibility(condition, { q1: 'option_a' })).toBe(true);
      expect(evaluateVisibility(condition, { q1: 'option_b' })).toBe(false);
      expect(evaluateVisibility(condition, {})).toBe(false);
    });

    it('evaluates atomic not_equals operator', () => {
      const condition = { field: 'q1', operator: 'not_equals' as const, value: 'option_a' };
      expect(evaluateVisibility(condition, { q1: 'option_b' })).toBe(true);
      expect(evaluateVisibility(condition, { q1: 'option_a' })).toBe(false);
      expect(evaluateVisibility(condition, {})).toBe(true);
    });

    it('evaluates atomic includes operator for arrays', () => {
      const condition = { field: 'q2', operator: 'includes' as const, value: 'opt_1' };
      expect(evaluateVisibility(condition, { q2: ['opt_1', 'opt_2'] })).toBe(true);
      expect(evaluateVisibility(condition, { q2: ['opt_2', 'opt_3'] })).toBe(false);
      expect(evaluateVisibility(condition, { q2: [] })).toBe(false);
    });

    it('evaluates atomic excludes operator for arrays', () => {
      const condition = { field: 'q2', operator: 'excludes' as const, value: 'none' };
      expect(evaluateVisibility(condition, { q2: ['opt_1', 'opt_2'] })).toBe(true);
      expect(evaluateVisibility(condition, { q2: ['opt_1', 'none'] })).toBe(false);
    });

    it('evaluates not_empty operator', () => {
      const condition = { field: 'q3', operator: 'not_empty' as const };
      expect(evaluateVisibility(condition, { q3: 'some text' })).toBe(true);
      expect(evaluateVisibility(condition, { q3: '  ' })).toBe(false);
      expect(evaluateVisibility(condition, { q3: ['a'] })).toBe(true);
      expect(evaluateVisibility(condition, { q3: [] })).toBe(false);
      expect(evaluateVisibility(condition, { q3: { row1: 'col1' } })).toBe(true);
      expect(evaluateVisibility(condition, { q3: {} })).toBe(false);
      expect(evaluateVisibility(condition, {})).toBe(false);
    });

    it('evaluates is_empty operator', () => {
      const condition = { field: 'q3', operator: 'is_empty' as const };
      expect(evaluateVisibility(condition, { q3: '' })).toBe(true);
      expect(evaluateVisibility(condition, { q3: [] })).toBe(true);
      expect(evaluateVisibility(condition, { q3: 'text' })).toBe(false);
    });

    it('evaluates compound AND rules', () => {
      const condition = {
        combinator: 'and' as const,
        rules: [
          { field: 'q1', operator: 'equals' as const, value: 'yes' },
          { field: 'q2', operator: 'includes' as const, value: 'target' },
        ],
      };
      expect(evaluateVisibility(condition, { q1: 'yes', q2: ['target', 'other'] })).toBe(true);
      expect(evaluateVisibility(condition, { q1: 'yes', q2: ['other'] })).toBe(false);
      expect(evaluateVisibility(condition, { q1: 'no', q2: ['target'] })).toBe(false);
    });

    it('evaluates compound OR rules', () => {
      const condition = {
        combinator: 'or' as const,
        rules: [
          { field: 'role', operator: 'equals' as const, value: 'doctor' },
          { field: 'role', operator: 'equals' as const, value: 'counsellor' },
        ],
      };
      expect(evaluateVisibility(condition, { role: 'doctor' })).toBe(true);
      expect(evaluateVisibility(condition, { role: 'counsellor' })).toBe(true);
      expect(evaluateVisibility(condition, { role: 'nurse' })).toBe(false);
    });

    it('evaluates compound NOT rules', () => {
      const condition = {
        combinator: 'not' as const,
        rules: [{ field: 'consent', operator: 'equals' as const, value: 'declined' }],
      };
      expect(evaluateVisibility(condition, { consent: 'agreed' })).toBe(true);
      expect(evaluateVisibility(condition, { consent: 'declined' })).toBe(false);
    });
  });

  describe('getCarryForwardOptions', () => {
    it('returns empty array if carryForwardFrom is not set', () => {
      const q: Question = { id: 'q2', type: 'single', label: 'Q2', required: true };
      expect(getCarryForwardOptions(q, { q1: ['opt1'] })).toEqual([]);
    });

    it('extracts selected option IDs from array answer in source question', () => {
      const q: Question = {
        id: 'q7',
        type: 'multi',
        label: 'Q7',
        required: true,
        carryForwardFrom: 'q6',
      };
      const answers: AnswerMap = { q6: ['depression', 'anxiety', 'substance_use'] };
      expect(getCarryForwardOptions(q, answers)).toEqual(['depression', 'anxiety', 'substance_use']);
    });

    it('extracts selected option from string answer in source question', () => {
      const q: Question = {
        id: 'q18',
        type: 'single',
        label: 'Q18',
        required: true,
        carryForwardFrom: 'q17',
      };
      const answers: AnswerMap = { q17: 'district_hospital' };
      expect(getCarryForwardOptions(q, answers)).toEqual(['district_hospital']);
    });
  });

  describe('applyExclusivity', () => {
    const exclusiveIds = ['none_of_above', 'no_destination'];

    it('keeps only the exclusive option when an exclusive option is selected', () => {
      const current = ['option1', 'option2'];
      const result = applyExclusivity(current, 'none_of_above', exclusiveIds);
      expect(result).toEqual(['none_of_above']);
    });

    it('removes exclusive options when a non-exclusive option is selected', () => {
      const current = ['none_of_above'];
      const result = applyExclusivity(current, 'option1', exclusiveIds);
      expect(result).toEqual([]); // filtered current, then caller appends option1 -> ['option1']
    });

    it('preserves existing non-exclusive selections when another non-exclusive is selected', () => {
      const current = ['option1', 'option2'];
      const result = applyExclusivity(current, 'option3', exclusiveIds);
      expect(result).toEqual(['option1', 'option2']);
    });
  });

  describe('validateQuestion', () => {
    it('enforces required single choice', () => {
      const q: Question = { id: 'q1', type: 'single', label: 'Question 1', required: true };
      expect(validateQuestion(q, undefined)).toContain('Question 1 is required.');
      expect(validateQuestion(q, '')).toContain('Question 1 is required.');
      expect(validateQuestion(q, 'opt1')).toEqual([]);
    });

    it('enforces required multi choice', () => {
      const q: Question = { id: 'q2', type: 'multi', label: 'Question 2', required: true };
      expect(validateQuestion(q, [])).toContain('Question 2 is required.');
      expect(validateQuestion(q, ['opt1'])).toEqual([]);
    });

    it('enforces Other specify text when other option is selected', () => {
      const q: Question = {
        id: 'q4',
        type: 'single',
        label: 'Role',
        required: true,
        otherSpecifyForOptionId: 'other',
      };
      // Selected 'other' but no text provided
      expect(validateQuestion(q, 'other', '')).toContain('Please specify your answer for "Other".');
      expect(validateQuestion(q, 'other', '  ')).toContain('Please specify your answer for "Other".');
      // Selected 'other' and text provided
      expect(validateQuestion(q, 'other', 'Clinical Psychologist')).toEqual([]);
      // Selected another option -> no other text required
      expect(validateQuestion(q, 'doctor', '')).toEqual([]);
    });

    it('enforces all matrix rows answered', () => {
      const q: Question = {
        id: 'q10',
        type: 'matrix',
        label: 'Treatment Impact',
        required: true,
        matrix: {
          rows: [
            { id: 'row1', label: 'Adherence' },
            { id: 'row2', label: 'Retention' },
            { id: 'row3', label: 'Viral Suppression' },
          ],
          columns: [
            { id: 'c1', label: 'No Impact' },
            { id: 'c2', label: 'Severe Impact' },
          ],
        },
      };

      // Incomplete matrix
      const incomplete = { row1: 'c1', row2: 'c2' };
      const errs = validateQuestion(q, incomplete);
      expect(errs.length).toBeGreaterThan(0);
      expect(errs[0]).toContain('1 row(s) remaining: Viral Suppression');

      // Complete matrix
      const complete = { row1: 'c1', row2: 'c2', row3: 'c1' };
      expect(validateQuestion(q, complete)).toEqual([]);
    });
  });

  describe('validateSection & validateForm', () => {
    const sampleSection: FormSection = {
      id: 'sec1',
      title: 'Facility Profile',
      questions: [
        { id: 'state', type: 'select', label: 'State', required: true },
        { id: 'district', type: 'select', label: 'District', required: true },
        {
          id: 'other_note',
          type: 'text',
          label: 'Notes',
          required: true,
          visibleWhen: { field: 'state', operator: 'equals', value: 'state_x' },
        },
      ],
    };

    it('validates only visible questions in a section', () => {
      const answers: AnswerMap = { state: 'state_y', district: 'dist_1' };
      const visibility = getVisibleQuestions([sampleSection], answers);

      // other_note is hidden because state is state_y
      expect(visibility.get('other_note')).toBe(false);

      const sectionErrors = validateSection(sampleSection, answers, visibility);
      expect(sectionErrors.size).toBe(0);
    });

    it('validates hidden fields when they become visible', () => {
      const answers: AnswerMap = { state: 'state_x', district: 'dist_1' };
      const visibility = getVisibleQuestions([sampleSection], answers);

      // other_note is visible because state is state_x, but no text provided
      expect(visibility.get('other_note')).toBe(true);

      const sectionErrors = validateSection(sampleSection, answers, visibility);
      expect(sectionErrors.has('other_note')).toBe(true);
    });

    it('validates entire form', () => {
      const answers: AnswerMap = { state: 'state_x' }; // missing district and other_note
      const formErrors = validateForm([sampleSection], answers);
      expect(formErrors.has('district')).toBe(true);
      expect(formErrors.has('other_note')).toBe(true);
    });
  });
});
