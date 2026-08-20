// ============================================================================
// Alliance Field Forms - Core Form Schema Types
// Declarative, versioned form definitions for offline-first survey rendering
// ============================================================================

/** Supported question input types */
export type QuestionType = 'single' | 'multi' | 'select' | 'text' | 'matrix';

/** Logical operators for conditional visibility rules */
export type RuleOperator = 'equals' | 'not_equals' | 'includes' | 'excludes' | 'not_empty' | 'is_empty';

/** Combinators for compound rules */
export type RuleCombinator = 'and' | 'or' | 'not';

/** A single conditional rule that evaluates against form answers */
export interface Rule {
  /** The question ID to evaluate */
  field: string;
  /** The comparison operator */
  operator: RuleOperator;
  /** The value(s) to compare against */
  value?: string | string[];
}

/** A compound rule combining multiple rules */
export interface CompoundRule {
  combinator: RuleCombinator;
  rules: Array<Rule | CompoundRule>;
}

/** Visibility condition - either a single rule, compound, or array of rules */
export type VisibilityCondition = Rule | CompoundRule | Rule[];

/** A selectable option within a question */
export interface Option {
  /** Unique option identifier */
  id: string;
  /** Display label */
  label: string;
  /** Whether this option is active/available */
  active?: boolean;
}

/** A row within a matrix question */
export interface MatrixRow {
  /** Unique row identifier */
  id: string;
  /** Row display label */
  label: string;
}

/** A column within a matrix question (typically a rating scale) */
export interface MatrixColumn {
  /** Unique column identifier */
  id: string;
  /** Column header label */
  label: string;
}

/** Validation rule types */
export type ValidationRuleType =
  | 'min_length'
  | 'max_length'
  | 'min_selections'
  | 'max_selections'
  | 'pattern'
  | 'all_rows_required';

/** A declarative validation rule */
export interface ValidationRule {
  type: ValidationRuleType;
  value?: number | string;
  message: string;
}

/** Matrix configuration for matrix-type questions */
export interface MatrixConfig {
  rows: MatrixRow[];
  columns: MatrixColumn[];
}

/** A single question within a form section */
export interface Question {
  /** Unique question identifier within the form */
  id: string;
  /** The input component type to render */
  type: QuestionType;
  /** Primary question label / prompt */
  label: string;
  /** Optional secondary help text or instructions */
  description?: string;
  /** Whether answering is required */
  required: boolean;
  /** Optional condition controlling when this question is shown */
  visibleWhen?: VisibilityCondition;
  /** Options for single/multi/select questions */
  options?: Option[];
  /** Optional dynamic lookup dataset type */
  lookupSource?: 'states' | 'districts' | 'art_centres' | string;
  /** Source question ID to carry forward selected options from */
  carryForwardFrom?: string;
  /** Option IDs that are mutually exclusive with all other options */
  exclusiveOptionIds?: string[];
  /** Option ID that triggers a free-text "Other (specify)" input */
  otherSpecifyForOptionId?: string;
  /** Matrix configuration (required when type is 'matrix') */
  matrix?: MatrixConfig;
  /** Additional validation rules */
  validation?: ValidationRule[];
}

/** A logical section/grouping of questions */
export interface FormSection {
  /** Unique section identifier */
  id: string;
  /** Section title */
  title: string;
  /** Optional section description */
  description?: string;
  /** Questions belonging to this section */
  questions: Question[];
}

/** A complete, immutable form definition */
export interface FormDefinition {
  /** Unique form identifier (e.g. 'art-centre-mental-health') */
  formId: string;
  /** Semantic version of this form definition (e.g. '1.0.0') */
  version: string;
  /** Form display title */
  title: string;
  /** Form description / purpose */
  description?: string;
  /** Ordered sections of the form */
  sections: FormSection[];
}

/** Map of question ID to answer value */
export type AnswerMap = Record<string, AnswerValue>;

/** Possible answer value types */
export type AnswerValue =
  | string
  | string[]
  | Record<string, string> // For matrix: rowId -> columnId
  | undefined
  | null;

/** Form submission status in client-side queue */
export type QueueStatus =
  | 'ready_to_sync'
  | 'syncing'
  | 'synced'
  | 'failed_retryable'
  | 'failed_requires_attention'
  | 'conflict';

/** An item in the client-side IndexedDB submission outbox */
export interface SubmissionQueueItem {
  localId: string;
  submissionId: string;
  idempotencyKey: string;
  formId: string;
  formVersion: string;
  lookupDatasetVersion: string;
  payload: Record<string, unknown>;
  otherSpecifyValues?: Record<string, string>;
  answerLabels?: Record<string, string | string[]>;
  status: QueueStatus;
  serverStatus?: 'pending' | 'syncing' | 'accepted' | 'synced' | 'failed';
  sheetsStatus?: 'pending' | 'exporting' | 'exported' | 'failed';
  sheetRow?: number;
  lastSheetsError?: string;
  createdAt: string;
  updatedAt: string;
  serverAcceptedAt?: string;
  retryCount: number;
  lastAttemptAt?: string;
  lastErrorCode?: string;
  lastSafeErrorMessage?: string;
  revisionNumber?: number;
  editReason?: string;
  lastEditedAt?: string;
  editedBy?: string;
}

/** Historical revision snapshot of an edited submission */
export interface SubmissionRevisionRecord {
  id?: number;
  submissionId: string;
  revisionNumber: number;
  payload: Record<string, unknown>;
  otherSpecifyValues?: Record<string, string>;
  editReason: string;
  editedBy?: string;
  createdAt: string;
}

/** Draft survey response stored locally */
export interface DraftRecord {
  localId: string;
  formId: string;
  formVersion: string;
  lookupDatasetVersion: string;
  answers: AnswerMap;
  otherSpecifyValues?: Record<string, string>;
  currentSectionIndex: number;
  completedSectionIds: string[];
  createdAt: string;
  updatedAt: string;
}
