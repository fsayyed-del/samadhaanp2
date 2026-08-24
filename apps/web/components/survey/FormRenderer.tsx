'use client';

import * as React from 'react';
import {
  evaluateVisibility,
  getCarryForwardOptions,
  validateSection,
  validateForm,
} from '@aff/form-schema';
import type {
  FormDefinition,
  DraftRecord,
  AnswerMap,
  SubmissionQueueItem,
  Option,
} from '@aff/form-schema';
import { Stepper, Button } from '@aff/ui';
import { QuestionShell } from './QuestionShell';
import { SingleChoiceField } from './SingleChoiceField';
import { MultiChoiceField } from './MultiChoiceField';
import { SearchableSelectField } from './SearchableSelectField';
import { MatrixSingleChoiceField } from './MatrixSingleChoiceField';
import { LongTextField } from './LongTextField';
import { AutosaveIndicator } from './AutosaveIndicator';
import { ValidationSummary } from './ValidationSummary';
import { ReviewSection } from './ReviewSection';
import { SubmitPanel } from './SubmitPanel';
import { SubmissionReceipt } from './SubmissionReceipt';
import { DraftService } from '../../lib/drafts/draft-service';
import { SubmissionService } from '../../lib/sync/submission-service';
import { ClientSyncEngine } from '../../lib/sync/sync-engine';
import { LookupService } from '../../lib/lookups/lookup-service';
import { EditReasonModal } from '../sync/EditReasonModal';
import { useAuth } from '../../lib/auth/auth-context';
import type { SelectOption } from '@aff/ui';

export interface FormRendererProps {
  formDef: FormDefinition;
  initialDraft: DraftRecord;
  isEditing?: boolean;
  editSubmissionId?: string;
  nextRevisionNumber?: number;
  onNavigateHome?: () => void;
  onNavigateSyncCentre?: () => void;
}

export function FormRenderer({
  formDef,
  initialDraft,
  isEditing,
  editSubmissionId,
  nextRevisionNumber,
  onNavigateHome,
  onNavigateSyncCentre,
}: FormRendererProps) {
  const { user } = useAuth();
  const [draft, setDraft] = React.useState<DraftRecord>(initialDraft);
  const [currentSectionIndex, setCurrentSectionIndex] = React.useState<number>(
    initialDraft.currentSectionIndex || 0,
  );
  const [isReviewMode, setIsReviewMode] = React.useState<boolean>(false);
  const [isSaving, setIsSaving] = React.useState<boolean>(false);
  const [lastSavedAt, setLastSavedAt] = React.useState<string>(initialDraft.updatedAt);
  const [sectionErrors, setSectionErrors] = React.useState<Map<string, string[]>>(new Map());
  const [submittedItem, setSubmittedItem] = React.useState<SubmissionQueueItem | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [isSyncing, setIsSyncing] = React.useState<boolean>(false);
  const [isReasonModalOpen, setIsReasonModalOpen] = React.useState<boolean>(false);

  // State / District / ART Centre dynamic lookup options
  const [states, setStates] = React.useState<SelectOption[]>([]);
  const [districts, setDistricts] = React.useState<SelectOption[]>([]);
  const [artCentres, setArtCentres] = React.useState<SelectOption[]>([]);

  // Load States lookup on mount
  React.useEffect(() => {
    LookupService.initialize().then(() => {
      LookupService.getStates().then((sts) => {
        setStates(sts.map((s) => ({ id: s.id, name: s.name })));
      });
    });
  }, []);

  // Cascading Lookups: State -> Districts
  const selectedState = draft.answers['q1_state'] as string | undefined;
  React.useEffect(() => {
    if (selectedState) {
      LookupService.getDistricts(selectedState).then((dsts) => {
        setDistricts(dsts.map((d) => ({ id: d.id, name: d.name })));
      });
    } else {
      setDistricts([]);
    }
  }, [selectedState]);

  // Cascading Lookups: District -> ART Centres
  const selectedDistrict = draft.answers['q2_district'] as string | undefined;
  React.useEffect(() => {
    if (selectedDistrict) {
      LookupService.getArtCentres(selectedDistrict).then((centres) => {
        setArtCentres(
          centres.map((c) => ({
            id: c.id,
            name: c.code ? `${c.name} (${c.code})` : c.name,
          })),
        );
      });
    } else {
      setArtCentres([]);
    }
  }, [selectedDistrict]);

  // Debounced Autosave (300ms)
  const autosaveTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const triggerAutosave = React.useCallback(
    (updatedDraft: DraftRecord) => {
      setIsSaving(true);
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }

      autosaveTimeoutRef.current = setTimeout(async () => {
        try {
          await DraftService.saveDraft(updatedDraft);
          setLastSavedAt(new Date().toISOString());
        } catch (err) {
          console.error('[FormRenderer] Autosave error:', err);
        } finally {
          setIsSaving(false);
        }
      }, 300);
    },
    [],
  );

  // Update Answer & Trigger Dynamic Evaluation
  const handleAnswerChange = (questionId: string, value: any) => {
    const updatedAnswers: AnswerMap = {
      ...draft.answers,
      [questionId]: value,
    };

    // Cascading reset logic for lookups: only reset downstream fields if the value actually changed
    const updatedOthers = { ...(draft.otherSpecifyValues || {}) };
    if (questionId === 'q1_state' && value !== draft.answers['q1_state']) {
      delete updatedAnswers['q2_district'];
      delete updatedAnswers['q3_art_centre'];
      delete updatedOthers['q1_state'];
      delete updatedOthers['q2_district'];
      delete updatedOthers['q3_art_centre'];
    } else if (questionId === 'q2_district' && value !== draft.answers['q2_district']) {
      delete updatedAnswers['q3_art_centre'];
      delete updatedOthers['q2_district'];
      delete updatedOthers['q3_art_centre'];
    }

    // Dynamic carry-forward cleanups (Q6 -> Q7)
    if (questionId === 'q6_conditions') {
      const q6Selected = Array.isArray(value) ? value : [];
      const currentQ7 = (draft.answers['q7_specialised_support'] as string[]) || [];
      const validQ7 = currentQ7.filter((id) => q6Selected.includes(id));
      updatedAnswers['q7_specialised_support'] = validQ7;
    }

    const updatedDraft: DraftRecord = {
      ...draft,
      answers: updatedAnswers,
      otherSpecifyValues: updatedOthers,
      currentSectionIndex,
    };

    setDraft(updatedDraft);
    triggerAutosave(updatedDraft);

    // Clear error for this question if any
    if (sectionErrors.has(questionId)) {
      const nextErrs = new Map(sectionErrors);
      nextErrs.delete(questionId);
      setSectionErrors(nextErrs);
    }
  };

  // Update "Other (specify)" text
  const handleOtherSpecifyChange = (questionId: string, text: string) => {
    const updatedOthers = {
      ...(draft.otherSpecifyValues || {}),
      [questionId]: text,
    };

    const updatedDraft: DraftRecord = {
      ...draft,
      otherSpecifyValues: updatedOthers,
      currentSectionIndex,
    };

    setDraft(updatedDraft);
    triggerAutosave(updatedDraft);

    if (sectionErrors.has(questionId)) {
      const nextErrs = new Map(sectionErrors);
      nextErrs.delete(questionId);
      setSectionErrors(nextErrs);
    }
  };

  const sections = formDef?.sections || [];
  const currentSection = sections[currentSectionIndex] || {
    id: 'section_fallback',
    title: typeof formDef?.title === 'object' ? (formDef.title as any).en : formDef?.title || 'Survey',
    description: '',
    questions: [],
  };
  const isFirstSection = currentSectionIndex === 0;
  const isLastSection = sections.length > 0 ? currentSectionIndex === sections.length - 1 : true;

  // Handle Section Validation & Progression
  const handleNextSection = () => {
    // 1. Consent Gate special handling (T-001)
    if (isFirstSection) {
      const consentVal = draft.answers['consent'];
      if (!consentVal) {
        setSectionErrors(
          new Map([['consent', ['Please select whether you agree to participate.']]]),
        );
        const consentEl = document.getElementById('question-container-consent');
        if (consentEl) {
          consentEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          consentEl.focus();
        }
        return;
      }
      if (consentVal === 'decline') {
        alert(
          'You have selected not to participate. The survey will now conclude. Thank you for your time.',
        );
        onNavigateHome?.();
        return;
      }
    }

    // 2. Validate current section visible questions
    const visibility = new Map<string, boolean>();
    for (const q of currentSection.questions) {
      visibility.set(q.id, evaluateVisibility(q.visibleWhen, draft.answers));
    }

    const errors = validateSection(
      currentSection,
      draft.answers,
      visibility,
      draft.otherSpecifyValues,
    );

    if (errors.size > 0) {
      setSectionErrors(errors);
      const firstErrorId = Array.from(errors.keys())[0];
      const targetElement = firstErrorId
        ? document.getElementById(`question-container-${firstErrorId}`) ||
          document.getElementById(firstErrorId)
        : null;
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetElement.focus();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    setSectionErrors(new Map());

    if (isLastSection) {
      setIsReviewMode(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const nextIdx = currentSectionIndex + 1;
      setCurrentSectionIndex(nextIdx);
      const updatedDraft = { ...draft, currentSectionIndex: nextIdx };
      setDraft(updatedDraft);
      triggerAutosave(updatedDraft);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevSection = () => {
    if (isReviewMode) {
      setIsReviewMode(false);
      return;
    }

    if (currentSectionIndex > 0) {
      const prevIdx = currentSectionIndex - 1;
      setCurrentSectionIndex(prevIdx);
      const updatedDraft = { ...draft, currentSectionIndex: prevIdx };
      setDraft(updatedDraft);
      triggerAutosave(updatedDraft);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Final Form Submission Trigger
  const handleInitiateSubmit = () => {
    // If editing existing submission, open mandatory reason modal first
    if (isEditing && editSubmissionId) {
      setIsReasonModalOpen(true);
      return;
    }

    executeSubmission();
  };

  // Actual execution of submission or amendment
  const executeSubmission = async (editReason?: string) => {
    // Full form server-grade client validation
    const formErrors = validateForm(
      sections,
      draft.answers,
      draft.otherSpecifyValues,
    );

    if (formErrors.size > 0) {
      setSectionErrors(formErrors);
      setIsReviewMode(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);
    try {
      let result;
      if (isEditing && editSubmissionId) {
        // Tracked revision amendment
        result = await SubmissionService.queueAmendmentForSubmission(
          editSubmissionId,
          draft,
          formDef,
          editReason || 'User amendment',
          user?.userId,
        );
      } else {
        // Brand new submission
        result = await SubmissionService.queueDraftForSubmission(
          draft,
          formDef,
          user?.userId,
        );
      }

      if (!result.success || !result.item) {
        setSectionErrors(result.errors || new Map([['form', ['Submission validation failed']]]));
        return;
      }

      const queuedItem = result.item;
      setSubmittedItem(queuedItem);

      // Attempt immediate background sync
      setIsSyncing(true);
      try {
        await ClientSyncEngine.syncSingleItem(queuedItem);
        const refreshed = await SubmissionService.getQueueItem(queuedItem.localId);
        if (refreshed) {
          setSubmittedItem(refreshed);
        }
      } catch (err) {
        console.warn('[FormRenderer] Immediate sync postponed to outbox:', err);
      } finally {
        setIsSyncing(false);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // If already submitted in this session, show receipt
  if (submittedItem) {
    return (
      <SubmissionReceipt
        item={submittedItem}
        isSyncing={isSyncing}
        onNewSurvey={() => onNavigateHome?.()}
        onGoToSyncCentre={() => onNavigateSyncCentre?.()}
      />
    );
  }

  // Stepper step definitions
  const stepperSteps = sections.map((s, idx) => ({
    id: s.id,
    title: s.title,
    isCompleted: idx < currentSectionIndex || isReviewMode,
  }));

  if (isReviewMode) {
    stepperSteps.push({
      id: 'review',
      title: 'Review & Submit',
      isCompleted: false,
    });
  }

  const effectiveStepIndex = isReviewMode ? sections.length : currentSectionIndex;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Mandatory Reason for Edit Modal */}
      <EditReasonModal
        submissionId={editSubmissionId || ''}
        nextRevisionNumber={nextRevisionNumber || 2}
        isOpen={isReasonModalOpen}
        onClose={() => setIsReasonModalOpen(false)}
        onConfirm={(reason) => {
          setIsReasonModalOpen(false);
          executeSubmission(reason);
        }}
        isSubmitting={isSubmitting}
      />

      {/* Editing Revision Banner */}
      {isEditing && editSubmissionId && (
        <div className="p-4 rounded-xl bg-[hsl(38,92%,95%)] border border-[hsl(38,90%,80%)] text-[hsl(38,95%,20%)] flex items-start gap-3 shadow-xs animate-in slide-in-from-top-2">
          <svg className="w-5 h-5 text-[hsl(38,92%,42%)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <div className="space-y-0.5 text-xs sm:text-sm">
            <p className="font-bold">
              Editing submission <span className="font-mono">{editSubmissionId.slice(0, 8)}…</span> (Revision {nextRevisionNumber || 2})
            </p>
            <p className="text-[11px] sm:text-xs text-[hsl(38,92%,30%)]">
              This will update the existing canonical record and save a historical revision snapshot.
            </p>
          </div>
        </div>
      )}

      {/* Header & Section Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[hsl(220,15%,15%)] tracking-tight">
              {formDef.title}
            </h1>
            <p className="text-xs text-[hsl(215,12%,45%)] font-semibold mt-0.5">
              Authoritative NACO Clinical Needs Assessment Form
            </p>
          </div>

          <AutosaveIndicator isSaving={isSaving} lastSavedAt={lastSavedAt} />
        </div>

        {/* Stepper Navigation */}
        <Stepper
          steps={stepperSteps}
          currentStepIndex={effectiveStepIndex}
          onStepClick={(idx) => {
            if (idx < currentSectionIndex || isReviewMode) {
              setIsReviewMode(idx === sections.length);
              setCurrentSectionIndex(Math.min(idx, sections.length - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        />
      </div>

      {/* Section Errors Banner */}
      {sectionErrors.size > 0 && <ValidationSummary errors={sectionErrors} />}

      {/* Main Form Content */}
      {isReviewMode ? (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-[hsl(210,80%,96%)] border border-[hsl(210,80%,85%)] text-xs text-[hsl(210,80%,25%)]">
            <p className="font-bold mb-1 text-sm">Review Your Responses</p>
            <p>
              Please verify all responses before submitting. Submissions are saved locally in your outbox immediately and synced automatically to the cloud.
            </p>
          </div>

          {sections.map((section, idx) => (
            <ReviewSection
              key={section.id}
              section={section}
              sectionIndex={idx}
              answers={draft.answers}
              otherSpecifyValues={draft.otherSpecifyValues}
              onEditSection={(targetIdx) => {
                setIsReviewMode(false);
                setCurrentSectionIndex(targetIdx);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ))}

          <SubmitPanel
            isSubmitting={isSubmitting}
            onSubmit={handleInitiateSubmit}
            onBackToReview={handlePrevSection}
          />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Section Heading Card */}
          <div className="p-5 sm:p-6 rounded-xl bg-white border border-[hsl(215,18%,86%)] shadow-xs space-y-1">
            <span className="text-xs font-bold text-[hsl(210,80%,45%)] tracking-wider uppercase">
              Section {currentSectionIndex + 1} of {sections.length}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[hsl(220,15%,15%)]">
              {currentSection.title}
            </h2>
            {currentSection.description && (
              <p className="text-xs sm:text-sm text-[hsl(215,12%,40%)] leading-relaxed pt-1">
                {currentSection.description}
              </p>
            )}
          </div>

          {/* Questions in Section */}
          <div className="space-y-5">
            {currentSection.questions.map((q) => {
              const isVisible = evaluateVisibility(q.visibleWhen, draft.answers);
              if (!isVisible) return null;

              const err = sectionErrors.get(q.id);

              // Dynamic Option Carry-Forward for Q7
              let dynamicOptions: Option[] = q.options || [];
              let isCarryForwardPending = false;
              let carriedIds: string[] = [];
              if (q.carryForwardFrom) {
                const sourceQ =
                  currentSection.questions.find((sq) => sq.id === q.carryForwardFrom) ||
                  sections.flatMap((s) => s.questions).find((sq) => sq.id === q.carryForwardFrom);
                const sourceOptions = sourceQ?.options || [];
                carriedIds = getCarryForwardOptions(q, draft.answers);
                const extraOptions = (q.options || []).filter(
                  (opt) =>
                    opt.id === 'none_of_selected' ||
                    opt.id.includes('none') ||
                    !sourceOptions.some((so) => so.id === opt.id),
                );

                if (carriedIds.length > 0) {
                  const carriedOptions = sourceOptions.filter((opt) => carriedIds.includes(opt.id));
                  dynamicOptions = [...carriedOptions, ...extraOptions];
                } else {
                  isCarryForwardPending = true;
                  dynamicOptions = [];
                }
              }

              // Dynamic Lookups for Q1, Q2, Q3
              if (q.lookupSource === 'states') {
                dynamicOptions = states.map((s) => ({ id: s.id, label: s.name }));
              } else if (q.lookupSource === 'districts') {
                dynamicOptions = districts.map((d) => ({ id: d.id, label: d.name }));
              } else if (q.lookupSource === 'art-centres' || q.lookupSource === 'art_centres') {
                dynamicOptions = artCentres.map((c) => ({
                  id: c.id,
                  label: c.name,
                }));
              }

              const selectOptions: SelectOption[] = dynamicOptions.map((opt) => ({
                id: opt.id,
                name: opt.label,
              }));

              const rawVal = draft.answers[q.id];
              const stringVal = typeof rawVal === 'string' ? rawVal : undefined;
              const arrayVal = Array.isArray(rawVal) ? rawVal : undefined;
              const matrixVal =
                typeof rawVal === 'object' && rawVal !== null && !Array.isArray(rawVal)
                  ? (rawVal as Record<string, string>)
                  : undefined;

              return (
                <QuestionShell
                  key={q.id}
                  id={q.id}
                  label={q.label}
                  description={q.description}
                  required={q.required}
                  error={err}
                >
                  {q.type === 'single' && (
                    <SingleChoiceField
                      id={q.id}
                      options={dynamicOptions}
                      value={stringVal}
                      onChange={(val) => handleAnswerChange(q.id, val)}
                      otherSpecifyForOptionId={q.otherSpecifyForOptionId}
                      otherSpecifyValue={draft.otherSpecifyValues?.[q.id]}
                      onOtherSpecifyChange={(txt) => handleOtherSpecifyChange(q.id, txt)}
                      error={err}
                    />
                  )}

                  {q.type === 'multi' && isCarryForwardPending ? (
                    <div className="p-4 rounded-xl bg-[hsl(215,20%,97%)] border border-dashed border-[hsl(215,18%,85%)] text-center space-y-1">
                      <p className="text-xs font-semibold text-[hsl(220,15%,35%)]">
                        ⚠️ Select concerns in Question 6 first
                      </p>
                      <p className="text-[11px] text-[hsl(215,12%,50%)]">
                        Only the conditions and concerns you select in Question 6 will appear here for specialised support assessment.
                      </p>
                    </div>
                  ) : q.type === 'multi' ? (
                    <MultiChoiceField
                      id={q.id}
                      options={dynamicOptions}
                      values={arrayVal || []}
                      exclusiveOptionIds={q.exclusiveOptionIds}
                      onChange={(vals) => handleAnswerChange(q.id, vals)}
                      otherSpecifyForOptionId={q.otherSpecifyForOptionId}
                      otherSpecifyValue={draft.otherSpecifyValues?.[q.id]}
                      onOtherSpecifyChange={(txt) => handleOtherSpecifyChange(q.id, txt)}
                      error={err}
                    />
                  ) : null}

                  {q.type === 'select' && (
                    <SearchableSelectField
                      id={q.id}
                      options={selectOptions}
                      value={stringVal}
                      onChange={(val) => handleAnswerChange(q.id, val)}
                      placeholder={
                        q.id === 'q1_state'
                          ? 'Select or search State / UT...'
                          : q.id === 'q2_district' && !selectedState
                            ? 'Select a State in Q1 first...'
                            : q.id === 'q2_district'
                              ? 'Select or search District...'
                              : q.id === 'q3_art_centre' && !selectedDistrict
                                ? 'Select a District in Q2 first...'
                                : 'Select or search Name of ART Centre...'
                      }
                      disabled={
                        (q.id === 'q2_district' && !selectedState) ||
                        (q.id === 'q3_art_centre' && !selectedDistrict)
                      }
                      otherSpecifyValue={draft.otherSpecifyValues?.[q.id]}
                      onOtherSpecifyChange={(txt) => handleOtherSpecifyChange(q.id, txt)}
                      error={err}
                    />
                  )}

                  {q.type === 'matrix' && q.matrix && (
                    <MatrixSingleChoiceField
                      id={q.id}
                      rows={q.matrix.rows}
                      columns={q.matrix.columns}
                      values={matrixVal || {}}
                      onChange={(matrixVals) => handleAnswerChange(q.id, matrixVals)}
                      error={err}
                    />
                  )}

                  {q.type === 'text' && (
                    <LongTextField
                      id={q.id}
                      value={stringVal || ''}
                      onChange={(val) => handleAnswerChange(q.id, val)}
                      placeholder="Enter detailed clinical or operational recommendations..."
                      error={err}
                    />
                  )}
                </QuestionShell>
              );
            })}
          </div>

          {/* Section Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-[hsl(215,18%,88%)]">
            <Button
              variant="outline"
              onClick={handlePrevSection}
              disabled={isFirstSection}
              className="px-5 font-semibold text-xs sm:text-sm"
            >
              Previous
            </Button>

            <Button
              onClick={handleNextSection}
              className="px-6 font-bold text-xs sm:text-sm shadow-xs"
            >
              {isLastSection ? 'Review & Submit' : 'Next Section'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
