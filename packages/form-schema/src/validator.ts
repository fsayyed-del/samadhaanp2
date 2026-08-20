// ============================================================================
// Alliance Field Forms - Form Definition Validator
// Validates form schema structure at publish/load time
// ============================================================================

import { z } from 'zod';
import type { FormDefinition } from './types';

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

const VisibilityConditionSchema = z.union([
  RuleSchema,
  CompoundRuleSchema,
  z.array(RuleSchema),
]);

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
  publishedAt: z.string().datetime().optional(),
  status: z.enum(['draft', 'published', 'archived']).optional(),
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
 * Check semantic consistency across questions within a form definition.
 * Catches broken carryForward references, duplicate question IDs, etc.
 *
 * @returns Array of consistency error descriptions. Empty array = valid.
 */
export function validateFormConsistency(form: FormDefinition | FormDefinitionInput): string[] {
  const errors: string[] = [];
  const questionIds = new Set<string>();
  const questionMap = new Map<string, { id: string; type: string; options?: Array<{ id: string }> }>();

  // Pass 1: Collect all question IDs and check uniqueness
  for (const section of form.sections) {
    for (const q of section.questions) {
      if (questionIds.has(q.id)) {
        errors.push(`Duplicate question ID: "${q.id}"`);
      }
      questionIds.add(q.id);
      questionMap.set(q.id, q);
    }
  }

  // Pass 2: Check reference integrity
  for (const section of form.sections) {
    for (const q of section.questions) {
      // Carry-forward references valid source question
      if (q.carryForwardFrom) {
        const sourceQ = questionMap.get(q.carryForwardFrom);
        if (!sourceQ) {
          errors.push(
            `Question "${q.id}" references non-existent carryForwardFrom "${q.carryForwardFrom}".`,
          );
        } else if (sourceQ.type !== 'multi' && sourceQ.type !== 'single' && sourceQ.type !== 'select') {
          errors.push(
            `Question "${q.id}" carryForwardFrom source "${q.carryForwardFrom}" must be a choice or select question.`,
          );
        }
      }

      // Exclusive options exist in option list
      if (q.exclusiveOptionIds && q.options) {
        const optionIds = new Set(q.options.map((o) => o.id));
        for (const excId of q.exclusiveOptionIds) {
          if (!optionIds.has(excId)) {
            errors.push(
              `Question "${q.id}" exclusiveOptionId "${excId}" does not exist in options list.`,
            );
          }
        }
      }

      // Matrix questions have rows and columns
      if (q.type === 'matrix') {
        if (!q.matrix || !q.matrix.rows || q.matrix.rows.length === 0 || !q.matrix.columns || q.matrix.columns.length === 0) {
          errors.push(
            `Matrix question "${q.id}" has missing matrix row/column configuration.`,
          );
        }
      }
    }
  }

  return errors;
}
