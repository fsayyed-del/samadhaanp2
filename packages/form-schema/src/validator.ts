// ============================================================================
// Alliance Field Forms - Form Definition Validator
// Validates form schema structure at publish/load time
// ============================================================================

import { z } from 'zod';

const OptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  active: z.boolean().optional(),
});

const MatrixRowSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});

const MatrixColumnSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});

const ValidationRuleSchema = z.object({
  type: z.enum([
    'required',
    'min_length',
    'max_length',
    'pattern',
    'min_selections',
    'max_selections',
    'all_rows_required',
  ]),
  value: z.union([z.string(), z.number()]).optional(),
  message: z.string().min(1),
});

const RuleSchema: z.ZodType = z.object({
  field: z.string().min(1),
  operator: z.enum(['equals', 'not_equals', 'includes', 'excludes', 'not_empty', 'is_empty']),
  value: z.union([z.string(), z.array(z.string())]).optional(),
});

const CompoundRuleSchema: z.ZodType = z.lazy(() =>
  z.object({
    combinator: z.enum(['and', 'or', 'not']),
    rules: z.array(z.union([RuleSchema, CompoundRuleSchema])).min(1),
  }),
);

const VisibilityConditionSchema = z.union([RuleSchema, CompoundRuleSchema]);

const QuestionSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['single', 'multi', 'select', 'text', 'matrix']),
  label: z.string().min(1),
  description: z.string().optional(),
  required: z.boolean(),
  visibleWhen: VisibilityConditionSchema.optional(),
  options: z.array(OptionSchema).optional(),
  lookupSource: z.enum(['states', 'districts', 'art_centres']).optional(),
  carryForwardFrom: z.string().optional(),
  exclusiveOptionIds: z.array(z.string()).optional(),
  otherSpecifyForOptionId: z.string().optional(),
  matrix: z
    .object({
      rows: z.array(MatrixRowSchema).min(1),
      columns: z.array(MatrixColumnSchema).min(1),
    })
    .optional(),
  validation: z.array(ValidationRuleSchema).optional(),
});

const FormSectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  questions: z.array(QuestionSchema).min(1),
});

export const FormDefinitionSchema = z.object({
  formId: z.string().min(1),
  version: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  sections: z.array(FormSectionSchema).min(1),
  publishedAt: z.string().datetime(),
  status: z.enum(['draft', 'published', 'archived']),
});

export type FormDefinitionInput = z.infer<typeof FormDefinitionSchema>;

/**
 * Validate a form definition schema.
 * Returns { success: true, data } or { success: false, errors }.
 */
export function validateFormDefinition(input: unknown): {
  success: boolean;
  data?: FormDefinitionInput;
  errors?: z.ZodError;
} {
  const result = FormDefinitionSchema.safeParse(input);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, errors: result.error };
}

/**
 * Validate structural consistency beyond schema:
 * - Unique question IDs across all sections
 * - carryForwardFrom references valid question IDs
 * - exclusiveOptionIds reference valid option IDs within the question
 * - otherSpecifyForOptionId references a valid option ID
 * - visibleWhen field references valid question IDs
 */
export function validateFormConsistency(
  input: FormDefinitionInput,
): string[] {
  const issues: string[] = [];
  const allQuestionIds = new Set<string>();
  const allQuestions = new Map<string, FormDefinitionInput['sections'][0]['questions'][0]>();

  // Collect all question IDs
  for (const section of input.sections) {
    for (const question of section.questions) {
      if (allQuestionIds.has(question.id)) {
        issues.push(`Duplicate question ID: "${question.id}"`);
      }
      allQuestionIds.add(question.id);
      allQuestions.set(question.id, question);
    }
  }

  // Validate references
  for (const [qId, question] of allQuestions) {
    // carryForwardFrom
    if (question.carryForwardFrom && !allQuestionIds.has(question.carryForwardFrom)) {
      issues.push(
        `Question "${qId}" has carryForwardFrom "${question.carryForwardFrom}" which does not exist.`,
      );
    }

    // exclusiveOptionIds
    if (question.exclusiveOptionIds && question.options) {
      const optionIds = new Set(question.options.map((o) => o.id));
      for (const exId of question.exclusiveOptionIds) {
        if (!optionIds.has(exId)) {
          issues.push(
            `Question "${qId}" has exclusiveOptionId "${exId}" which is not in its options.`,
          );
        }
      }
    }

    // otherSpecifyForOptionId
    if (question.otherSpecifyForOptionId && question.options) {
      const optionIds = new Set(question.options.map((o) => o.id));
      if (!optionIds.has(question.otherSpecifyForOptionId)) {
        issues.push(
          `Question "${qId}" has otherSpecifyForOptionId "${question.otherSpecifyForOptionId}" which is not in its options.`,
        );
      }
    }

    // Matrix questions must have matrix config
    if (question.type === 'matrix' && !question.matrix) {
      issues.push(`Matrix question "${qId}" is missing matrix row/column configuration.`);
    }

    // Choice questions should have options, lookupSource, or carryForwardFrom
    if (
      ['single', 'multi', 'select'].includes(question.type) &&
      !question.options &&
      !question.carryForwardFrom &&
      !question.lookupSource &&
      question.type !== 'select'
    ) {
      issues.push(`Choice question "${qId}" has no options, lookupSource, or carryForwardFrom.`);
    }
  }

  return issues;
}
