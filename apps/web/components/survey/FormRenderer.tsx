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
            name: c.name,
            code: c.code,
          })),
        );
      });
    } else {
      setArtCentres([]);
    }
  }, [selectedDistrict]);

  // Debounced Autosave (1.5s)
  const saveTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const triggerAutosave = React.useCallback(
    (updatedDraft: DraftRecord) => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      setIsSaving(true);

      saveTimeoutRef.current = setTimeout(async () => {
        try {
          await DraftService.saveDraft(updatedDraft);
          setLastSavedAt(new Date().toISOString());
        } catch (err) {
          console.error('[Autosave] Failed to save draft locally:', err);
        } finally {
          setIsSaving(false);
        }
      }, 1500);
    },
    [],
  );

  // Update an answer
  const handleAnswerChange = (questionId: string, value: any) => {
    const updatedAnswers: AnswerMap = {
      ...draft.answers,
      [questionId]: value,
    };

    // Cascading lookup invalidation
    if (questionId === 'q1_state' && draft.answers['q1_state'] !== value) {
      delete updatedAnswers['q2_district'];
      delete updatedAnswers['q3_art_centre'];
    } else if (questionId === 'q2_district' && draft.answers['q2_district'] !== value) {
      delete updatedAnswers['q3_art_centre'];
    }

    const updatedDraft: DraftRecord = {
      ...draft,
      answers: updatedAnswers,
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

  const currentSection = formDef.sections[currentSectionIndex]!;
  const isFirstSection = currentSectionIndex === 0;
  const isLastSection = currentSectionIndex === formDef.sections.length - 1;

  // Handle Section Validation & Progression
  const handleNextSection = () => {
    // 1. Consent Gate special handling (T-001)
    if (isFirstSection) {
      const consentVal = draft.answers['consent'];
      if (!consentVal) {
        setSectionErrors(
          new Map([['consent', ['Please select whether you agree to participate.']]]),
        );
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
      setSectionErrors(new Map());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEditSectionFromReview = (index: number) => {
    setIsReviewMode(false);
    setCurrentSectionIndex(index);
    setSectionErrors(new Map());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Submit survey (New or Amendment)
  const handleSubmitSurvey = async () => {
    // Full form validation check
    const fullValidationErrors = validateForm(
      formDef.sections,
      draft.answers,
      draft.otherSpecifyValues,
    );

    if (fullValidationErrors.size > 0) {
      setSectionErrors(fullValidationErrors);
      setIsReviewMode(true);
      alert('Please complete all required questions before submitting.');
      return;
    }

    // If editing existing submission, require explicit reason before saving
    if (isEditing && editSubmissionId) {
      setIsReasonModalOpen(true);
      return;
    }

    setIsSubmitting(true);
    try {
      // Queue new submission into immutable outbox
      const result = await SubmissionService.queueDraftForSubmission(
        draft,
        formDef,
        user?.userId || 'enumerator',
      );
      if (result.success && result.item) {
        setSubmittedItem(result.item);

        // Attempt immediate background sync
        setIsSyncing(true);
        ClientSyncEngine.processQueue()
          .then(async () => {
            if (result.item) {
              const refreshed = await SubmissionService.getQueueItem(result.item.localId);
              if (refreshed) setSubmittedItem(refreshed);
            }
          })
          .finally(() => {
            setIsSyncing(false);
          });
      }
    } catch (err) {
      console.error('[Submit] Error submitting survey:', err);
      alert('Could not save submission to device. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm amendment with reason
  const handleConfirmRevision = async (editReason: string) => {
    if (!editSubmissionId) return;
    setIsSubmitting(true);
    try {
      const result = await SubmissionService.queueAmendmentForSubmission(
        editSubmissionId,
        draft,
        formDef,
        editReason,
        user?.userId || 'enumerator',
      );

      if (result.success && result.item) {
        setIsReasonModalOpen(false);
        setSubmittedItem(result.item);

        // Attempt immediate background sync of revision
        setIsSyncing(true);
        ClientSyncEngine.processQueue()
          .then(async () => {
            if (result.item) {
              const refreshed = await SubmissionService.getQueueItem(result.item.localId);
              if (refreshed) setSubmittedItem(refreshed);
            }
          })
          .finally(() => {
            setIsSyncing(false);
          });
      } else if (result.errors) {
        alert('Validation failed: ' + Array.from(result.errors.values()).flat().join(', '));
      }
    } catch (err: any) {
      console.error('[Amendment] Error saving revision:', err);
      alert('Could not save revision: ' + (err.message || 'Unknown error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Manual retry sync from receipt
  const handleManualSync = async () => {
    if (!submittedItem) return;
    setIsSyncing(true);
    try {
      await ClientSyncEngine.processQueue();
      const refreshed = await SubmissionService.getQueueItem(submittedItem.localId);
      if (refreshed) setSubmittedItem(refreshed);
    } finally {
      setIsSyncing(false);
    }
  };

  // Show confirmation receipt if already submitted
  if (submittedItem) {
    return (
      <div className="py-8 px-4 max-w-2xl mx-auto">
        <SubmissionReceipt
          item={submittedItem}
          onNewSurvey={() => {
            setSubmittedItem(null);
            onNavigateHome?.();
          }}
          onGoToSyncCentre={() => {
            onNavigateSyncCentre?.();
          }}
          onManualSync={handleManualSync}
          isSyncing={isSyncing}
        />
      </div>
    );
  }

  // Stepper items definition
  const stepperSteps = formDef.sections.map((s, idx) => ({
    id: s.id,
    title: s.title,
    isCompleted: idx < currentSectionIndex,
  }));

  return (
    <div className="max-w-3xl mx-auto pb-24 px-4 sm:px-6">
      {/* Amendment Edit Reason Modal */}
      {isEditing && editSubmissionId && (
        <EditReasonModal
          submissionId={editSubmissionId}
          nextRevisionNumber={nextRevisionNumber || 2}
          isOpen={isReasonModalOpen}
          onClose={() => setIsReasonModalOpen(false)}
          onConfirm={handleConfirmRevision}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Editing Warning Banner */}
      {isEditing && editSubmissionId && (
        <div className="mb-4 p-4 rounded-xl bg-[hsl(38,90%,96%)] border border-[hsl(38,80%,80%)] text-[hsl(38,90%,25%)] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[hsl(38,90%,40%)] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>
              Editing submission <strong className="font-mono">{editSubmissionId.slice(0, 8)}…</strong> (Revision {nextRevisionNumber || 2}). This will update the existing record.
            </span>
          </div>
          <span className="font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[hsl(38,90%,88%)] text-[hsl(38,90%,20%)] self-start sm:self-auto">
            Amendment Mode
          </span>
        </div>
      )}

      {/* Top sticky progress & autosave header */}
      <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-md pt-4 pb-3 border-b border-[hsl(215,18%,88%)] mb-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h1 className="text-sm sm:text-base font-bold text-[hsl(220,15%,15%)] truncate max-w-[280px] sm:max-w-md">
              {formDef.title}
            </h1>
            <p className="text-[11px] text-[hsl(215,12%,45%)]">
              Version {formDef.version} • Lookup: {draft.lookupDatasetVersion}
            </p>
          </div>

          <AutosaveIndicator isSaving={isSaving} lastSavedAt={lastSavedAt} />
        </div>

        {!isReviewMode && (
          <Stepper
            steps={stepperSteps}
            currentStepIndex={currentSectionIndex}
            onStepClick={(idx) => {
              if (idx < currentSectionIndex) {
                setCurrentSectionIndex(idx);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          />
        )}
      </div>

      {/* Validation Summary if errors exist */}
      {sectionErrors.size > 0 && (
        <div className="mb-6">
          <ValidationSummary
            errors={sectionErrors}
            onJumpToQuestion={(qId) => {
              const el = document.getElementById(`question-container-${qId}`);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
          />
        </div>
      )}

      {/* Mode A: Review All Sections Before Final Submission */}
      {isReviewMode ? (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="p-5 rounded-xl bg-[hsl(210,80%,98%)] border border-[hsl(210,80%,85%)]">
            <h2 className="text-base font-bold text-[hsl(210,80%,30%)]">
              Review Your Responses
            </h2>
            <p className="text-xs text-[hsl(215,12%,40%)] mt-1">
              Please review your answers before submitting. You can click "Edit" on any section to make changes.
            </p>
          </div>

          {formDef.sections.map((sec, idx) => (
            <ReviewSection
              key={sec.id}
              section={sec}
              sectionIndex={idx}
              answers={draft.answers}
              otherSpecifyValues={draft.otherSpecifyValues}
              onEditSection={handleEditSectionFromReview}
            />
          ))}

          <SubmitPanel
            isSubmitting={isSubmitting}
            onSubmit={handleSubmitSurvey}
            onBackToReview={() => {
              setIsReviewMode(false);
              setCurrentSectionIndex(formDef.sections.length - 1);
            }}
          />
        </div>
      ) : (
        /* Mode B: Active Questionnaire Section */
        <div className="space-y-6">
          <div className="border-b border-[hsl(215,18%,90%)] pb-3">
            <h2 className="text-lg font-bold text-[hsl(220,15%,15%)]">
              Section {currentSectionIndex + 1}: {currentSection.title}
            </h2>
            {currentSection.description && (
              <p className="text-xs text-[hsl(215,12%,45%)] mt-1 leading-relaxed">
                {currentSection.description}
              </p>
            )}
          </div>

          <div className="space-y-5">
            {currentSection.questions.map((question) => {
              const isVisible = evaluateVisibility(question.visibleWhen, draft.answers);
              if (!isVisible) return null;

              const err = sectionErrors.get(question.id);
              const val = draft.answers[question.id];
              const otherVal = draft.otherSpecifyValues?.[question.id];

              return (
                <QuestionShell
                  key={question.id}
                  id={question.id}
                  label={question.label}
                  description={question.description}
                  required={question.required}
                  error={err}
                >
                  {/* Single Choice Field */}
                  {question.type === 'single' && (
                    <SingleChoiceField
                      id={question.id}
                      options={
                        question.carryForwardFrom
                          ? (getCarryForwardOptions(question, draft.answers).map((id) => {
                              // Lookup label from source question or fallback
                              const sourceQ = formDef.sections
                                .flatMap((s) => s.questions)
                                .find((q) => q.id === question.carryForwardFrom);
                              const opt = sourceQ?.options?.find((o) => o.id === id);
                              return opt || { id, label: id };
                            }))
                          : question.options || []
                      }
                      value={val as string}
                      onChange={(v) => handleAnswerChange(question.id, v)}
                      otherSpecifyForOptionId={question.otherSpecifyForOptionId}
                      otherSpecifyValue={otherVal}
                      onOtherSpecifyChange={(t) => handleOtherSpecifyChange(question.id, t)}
                      error={err}
                    />
                  )}

                  {/* Multi Choice Field */}
                  {question.type === 'multi' && (
                    <MultiChoiceField
                      id={question.id}
                      options={
                        question.carryForwardFrom
                          ? [
                              ...(question.options?.filter((o) =>
                                question.exclusiveOptionIds?.includes(o.id),
                              ) || []),
                              ...getCarryForwardOptions(question, draft.answers).map((id) => {
                                const sourceQ = formDef.sections
                                  .flatMap((s) => s.questions)
                                  .find((q) => q.id === question.carryForwardFrom);
                                const opt = sourceQ?.options?.find((o) => o.id === id);
                                return opt || { id, label: id };
                              }),
                            ]
                          : question.options || []
                      }
                      values={(val as string[]) || []}
                      onChange={(v) => handleAnswerChange(question.id, v)}
                      exclusiveOptionIds={question.exclusiveOptionIds}
                      otherSpecifyForOptionId={question.otherSpecifyForOptionId}
                      otherSpecifyValue={otherVal}
                      onOtherSpecifyChange={(t) => handleOtherSpecifyChange(question.id, t)}
                      error={err}
                    />
                  )}

                  {/* Cascading Searchable Selects / Open Input */}
                  {question.type === 'select' && (
                    <SearchableSelectField
                      options={
                        question.lookupSource === 'states'
                          ? states
                          : question.lookupSource === 'districts'
                            ? districts
                            : question.lookupSource === 'art_centres'
                              ? artCentres
                              : (question.options?.map((o) => ({ id: o.id, name: o.label })) || [])
                      }
                      value={val as string}
                      onChange={(v) => handleAnswerChange(question.id, v)}
                      placeholder={
                        question.id === 'q1_state'
                          ? 'Type or select State / Union Territory...'
                          : question.id === 'q2_district'
                            ? 'Type or select District...'
                            : question.id === 'q3_art_centre'
                              ? 'Type name of ART Centre...'
                              : `Enter or select ${question.label}...`
                      }
                      allowCustomInput={true}
                      error={err}
                      disabled={false}
                    />
                  )}

                  {/* Matrix Single Choice Field */}
                  {question.type === 'matrix' && question.matrix && (
                    <MatrixSingleChoiceField
                      id={question.id}
                      rows={question.matrix.rows}
                      columns={question.matrix.columns}
                      values={(val as Record<string, string>) || {}}
                      onChange={(v) => handleAnswerChange(question.id, v)}
                      error={err}
                    />
                  )}

                  {/* Long Text Field */}
                  {question.type === 'text' && (
                    <LongTextField
                      id={question.id}
                      value={val as string}
                      onChange={(v) => handleAnswerChange(question.id, v)}
                      minCharCount={
                        (question.validation?.find((v) => v.type === 'min_length')
                          ?.value as number) || 10
                      }
                      error={err}
                    />
                  )}
                </QuestionShell>
              );
            })}
          </div>

          {/* Stepper Navigation Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-[hsl(215,18%,90%)]">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevSection}
              disabled={isFirstSection}
              className="px-6"
            >
              Back
            </Button>

            <Button
              type="button"
              onClick={handleNextSection}
              size="lg"
              className="px-8 font-bold shadow"
            >
              {isLastSection ? 'Review & Submit' : 'Continue to Next Section'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
