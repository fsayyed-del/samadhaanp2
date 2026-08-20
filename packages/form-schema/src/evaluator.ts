// ============================================================================
// Alliance Field Forms - Form Rule Evaluator
// Evaluates visibility, carry-forward, exclusivity, and validation rules
// ============================================================================

import type {
  Rule,
  CompoundRule,
  VisibilityCondition,
  AnswerMap,
  AnswerValue,
  Question,
  FormSection,
  ValidationRule,
} from './types';

/**
 * Check if a condition object is a compound rule (has a combinator).
 */
function isCompoundRule(condition: any): condition is CompoundRule {
  return typeof condition === 'object' && condition !== null && 'combinator' in condition;
}

/**
 * Evaluate a single atomic rule against the current answers.
 */
function evaluateRule(rule: Rule, answers: AnswerMap): boolean {
  const answer = answers[rule.field];

  switch (rule.operator) {
    case 'equals':
      return answer === rule.value;

    case 'not_equals':
      return answer !== rule.value;

    case 'includes': {
      if (Array.isArray(answer) && typeof rule.value === 'string') {
        return answer.includes(rule.value);
      }
      if (Array.isArray(answer) && Array.isArray(rule.value)) {
        return rule.value.some((v) => answer.includes(v));
      }
      return answer === rule.value;
    }

    case 'excludes': {
      if (Array.isArray(answer) && typeof rule.value === 'string') {
        return !answer.includes(rule.value);
      }
      if (Array.isArray(answer) && Array.isArray(rule.value)) {
        return !rule.value.some((v) => answer.includes(v));
      }
      return answer !== rule.value;
    }

    case 'not_empty': {
      if (answer === undefined || answer === null) return false;
      if (typeof answer === 'string') return answer.trim().length > 0;
      if (Array.isArray(answer)) return answer.length > 0;
      if (typeof answer === 'object') return Object.keys(answer).length > 0;
      return true;
    }

    case 'is_empty': {
      if (answer === undefined || answer === null) return true;
      if (typeof answer === 'string') return answer.trim().length === 0;
      if (Array.isArray(answer)) return answer.length === 0;
      if (typeof answer === 'object') return Object.keys(answer).length === 0;
      return false;
    }

    default:
      return false;
  }
}

/**
 * Recursively evaluate a visibility condition (simple, array, or compound).
 */
export function evaluateVisibility(
  condition: VisibilityCondition | Rule[] | undefined,
  answers: AnswerMap,
): boolean {
  if (!condition) return true; // No condition = always visible

  if (Array.isArray(condition)) {
    return condition.every((r) => evaluateVisibility(r, answers));
  }

  if (!isCompoundRule(condition)) {
    return evaluateRule(condition as Rule, answers);
  }

  const { combinator, rules } = condition;

  switch (combinator) {
    case 'and':
      return rules.every((r) => evaluateVisibility(r, answers));
    case 'or':
      return rules.some((r) => evaluateVisibility(r, answers));
    case 'not':
      return rules.length > 0 ? !evaluateVisibility(rules[0]!, answers) : true;
    default:
      return true;
  }
}

/**
 * Determine which questions are visible given current answers.
 */
export function getVisibleQuestions(
  sections: FormSection[],
  answers: AnswerMap,
): Map<string, boolean> {
  const visibility = new Map<string, boolean>();

  for (const section of sections) {
    for (const question of section.questions) {
      visibility.set(question.id, evaluateVisibility(question.visibleWhen, answers));
    }
  }

  return visibility;
}

/**
 * Compute carry-forward options for a question.
 * Returns the option IDs from the source question that were selected.
 */
export function getCarryForwardOptions(
  question: Question,
  answers: AnswerMap,
): string[] {
  if (!question.carryForwardFrom) return [];

  const sourceAnswer = answers[question.carryForwardFrom];

  if (Array.isArray(sourceAnswer)) {
    return sourceAnswer;
  }
  if (typeof sourceAnswer === 'string' && sourceAnswer.length > 0) {
    return [sourceAnswer];
  }

  return [];
}

/**
 * Apply mutual exclusivity logic.
 * When an exclusive option is selected, all other options should be deselected.
 * When a non-exclusive option is selected, all exclusive options should be deselected.
 *
 * @returns The cleaned selection array after applying exclusivity.
 */
export function applyExclusivity(
  currentSelection: string[],
  newlySelectedId: string,
  exclusiveOptionIds: string[],
): string[] {
  const isExclusive = exclusiveOptionIds.includes(newlySelectedId);

  if (isExclusive) {
    // Selecting an exclusive option: keep only the exclusive one
    return [newlySelectedId];
  }

  // Selecting a non-exclusive option: remove any exclusive options
  return currentSelection.filter((id) => !exclusiveOptionIds.includes(id));
}

/**
 * Validate a single question's answer.
 * @returns Array of error messages. Empty array = valid.
 */
export function validateQuestion(
  question: Question,
  answer: AnswerValue,
  otherSpecifyValue?: string,
  allAnswers?: AnswerMap,
): string[] {
  const errors: string[] = [];

  // Required check
  if (question.required) {
    if (answer === undefined || answer === null) {
      errors.push(`${question.label} is required.`);
      return errors;
    }
    if (typeof answer === 'string' && answer.trim().length === 0) {
      errors.push(`${question.label} is required.`);
      return errors;
    }
    if (Array.isArray(answer) && answer.length === 0) {
      errors.push(`${question.label} is required.`);
      return errors;
    }
    if (question.type === 'matrix' && question.matrix) {
      const matrixAnswer = (typeof answer === 'object' ? answer : {}) as Record<string, string>;
      const unansweredRows = question.matrix.rows.filter(
        (row) => !matrixAnswer[row.id] || matrixAnswer[row.id]!.trim().length === 0,
      );
      if (unansweredRows.length > 0) {
        errors.push(
          `Please answer all rows. ${unansweredRows.length} row(s) remaining: ${unansweredRows.map((r) => r.label).join(', ')}.`,
        );
        return errors;
      }
    }
  }

  // If no answer and not required, skip further validation
  if (answer === undefined || answer === null) return errors;

  // Strict Carry-Forward Subset Validation (e.g. Q7 selections must be in Q6 selections)
  if (question.carryForwardFrom && allAnswers) {
    const sourceAnswer = allAnswers[question.carryForwardFrom];
    const sourceAllowedIds = Array.isArray(sourceAnswer)
      ? sourceAnswer
      : typeof sourceAnswer === 'string' && sourceAnswer.length > 0
        ? [sourceAnswer]
        : [];

    const allowedSet = new Set([
      ...sourceAllowedIds,
      ...(question.exclusiveOptionIds || ['none_of_selected']),
    ]);

    if (Array.isArray(answer)) {
      const invalidSelections = answer.filter((id) => !allowedSet.has(id));
      if (invalidSelections.length > 0) {
        errors.push(
          `Selected options must be selected from the concerns chosen in Question 6 first.`,
        );
      }
    } else if (typeof answer === 'string' && answer.length > 0 && !allowedSet.has(answer)) {
      errors.push(
        `Selected option "${answer}" must be selected from the concerns chosen in Question 6 first.`,
      );
    }
  }

  // "Other specify" required when other option selected
  if (question.otherSpecifyForOptionId) {
    const isOtherSelected = Array.isArray(answer)
      ? answer.includes(question.otherSpecifyForOptionId)
      : answer === question.otherSpecifyForOptionId;

    if (isOtherSelected && (!otherSpecifyValue || otherSpecifyValue.trim().length === 0)) {
      errors.push('Please specify your answer for "Other".');
    }
  }

  // Matrix: all rows required
  if (question.type === 'matrix' && question.matrix) {
    const matrixAnswer = (typeof answer === 'object' ? answer : {}) as Record<string, string>;
    const unansweredRows = question.matrix.rows.filter(
      (row) => !matrixAnswer[row.id] || matrixAnswer[row.id]!.trim().length === 0,
    );
    if (unansweredRows.length > 0) {
      errors.push(
        `Please answer all rows. ${unansweredRows.length} row(s) remaining: ${unansweredRows.map((r) => r.label).join(', ')}.`,
      );
    }
  }

  // Custom validation rules
  if (question.validation) {
    for (const rule of question.validation) {
      const ruleError = evaluateValidationRule(rule, answer);
      if (ruleError) errors.push(ruleError);
    }
  }

  return errors;
}

/**
 * Evaluate a single validation rule against an answer value.
 */
function evaluateValidationRule(rule: ValidationRule, answer: AnswerValue): string | null {
  switch (rule.type) {
    case 'min_length': {
      if (typeof answer === 'string' && answer.length < (rule.value as number)) {
        return rule.message;
      }
      return null;
    }
    case 'max_length': {
      if (typeof answer === 'string' && answer.length > (rule.value as number)) {
        return rule.message;
      }
      return null;
    }
    case 'min_selections': {
      if (Array.isArray(answer) && answer.length < (rule.value as number)) {
        return rule.message;
      }
      return null;
    }
    case 'max_selections': {
      if (Array.isArray(answer) && answer.length > (rule.value as number)) {
        return rule.message;
      }
      return null;
    }
    case 'pattern': {
      if (typeof answer === 'string' && typeof rule.value === 'string') {
        const regex = new RegExp(rule.value);
        if (!regex.test(answer)) return rule.message;
      }
      return null;
    }
    case 'all_rows_required': {
      return null;
    }
    default:
      return null;
  }
}

/**
 * Validate all visible questions in a section.
 * @returns Map of questionId -> error messages
 */
export function validateSection(
  section: FormSection,
  answers: AnswerMap,
  visibility: Map<string, boolean>,
  otherSpecifyValues?: Record<string, string>,
): Map<string, string[]> {
  const errors = new Map<string, string[]>();

  for (const question of section.questions) {
    // Only validate visible questions
    if (!visibility.get(question.id)) continue;

    const answer = answers[question.id];
    const otherValue = otherSpecifyValues?.[question.id];
    const questionErrors = validateQuestion(question, answer, otherValue, answers);

    if (questionErrors.length > 0) {
      errors.set(question.id, questionErrors);
    }
  }

  return errors;
}

/**
 * Validate an entire form submission.
 * @returns Map of questionId -> error messages. Empty map = valid.
 */
export function validateForm(
  sections: FormSection[],
  answers: AnswerMap,
  otherSpecifyValues?: Record<string, string>,
): Map<string, string[]> {
  const visibility = getVisibleQuestions(sections, answers);
  const allErrors = new Map<string, string[]>();

  for (const section of sections) {
    const sectionErrors = validateSection(section, answers, visibility, otherSpecifyValues);
    for (const [qId, errs] of sectionErrors) {
      allErrors.set(qId, errs);
    }
  }

  return allErrors;
}
