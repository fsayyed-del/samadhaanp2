'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FormRenderer } from '../../../components/survey/FormRenderer';
import { DraftService } from '../../../lib/drafts/draft-service';
import { SubmissionService } from '../../../lib/sync/submission-service';
import { getFormDefinition } from '@aff/form-schema';
import type { DraftRecord } from '@aff/form-schema';

export default function SurveySessionPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = (params?.['localId'] as string) || '';
  // Support both /survey/local-id and /survey/edit-uuid
  const isExplicitEdit = rawId.startsWith('edit-');
  const targetId = isExplicitEdit ? rawId.replace(/^edit-/, '') : rawId;

  const [draft, setDraft] = React.useState<DraftRecord | null>(null);
  const [isEditing, setIsEditing] = React.useState<boolean>(false);
  const [editSubmissionId, setEditSubmissionId] = React.useState<string | undefined>();
  const [nextRevisionNumber, setNextRevisionNumber] = React.useState<number>(2);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!targetId) return;

    // 1. If explicit edit or regular id, check if it matches an existing submission in queue
    SubmissionService.getQueueItem(targetId)
      .then((existingSubmission) => {
        if (existingSubmission) {
          const isTb =
            existingSubmission.formId === 'tb_screening_phase2' ||
            existingSubmission.formId === 'tb-screening' ||
            existingSubmission.formVersion === '12' ||
            (existingSubmission.payload && (existingSubmission.payload as any).inmate_name !== undefined);

          if (isTb) {
            router.replace(
              `/screening/new?edit=${encodeURIComponent(existingSubmission.submissionId || existingSubmission.localId)}`,
            );
            return;
          }

          const editDraft: DraftRecord = {
            localId: existingSubmission.localId,
            formId: existingSubmission.formId,
            formVersion: existingSubmission.formVersion,
            lookupDatasetVersion: existingSubmission.lookupDatasetVersion,
            answers: { ...existingSubmission.payload } as any,
            otherSpecifyValues: { ...existingSubmission.otherSpecifyValues },
            currentSectionIndex: 0,
            completedSectionIds: [],
            createdAt: existingSubmission.createdAt,
            updatedAt: new Date().toISOString(),
          };
          setDraft(editDraft);
          setIsEditing(true);
          setEditSubmissionId(existingSubmission.submissionId);
          setNextRevisionNumber((existingSubmission.revisionNumber || 1) + 1);
          setLoading(false);
          return;
        }

        // 2. Otherwise check if it is an active in-progress draft
        return DraftService.getDraft(targetId).then((existingDraft) => {
          if (existingDraft) {
            const isTb =
              existingDraft.formId === 'tb_screening_phase2' ||
              existingDraft.formId === 'tb-screening' ||
              existingDraft.formVersion === '12' ||
              (existingDraft.answers && (existingDraft.answers as any).inmate_name !== undefined);

            if (isTb) {
              router.replace(`/screening/new?edit=${encodeURIComponent(targetId)}`);
              return;
            }

            setDraft(existingDraft);
            setIsEditing(false);
          } else {
            setError('Draft or submission not found on this device.');
          }
          setLoading(false);
        });
      })
      .catch((err) => {
        console.error('[SurveyPage] Error loading draft or submission:', err);
        setError('Error loading survey record from device.');
        setLoading(false);
      });
  }, [targetId]);

  if (loading) {
    return (
      <div className="py-16 text-center text-xs text-[hsl(215,12%,45%)] space-y-2">
        <svg className="w-6 h-6 animate-spin mx-auto text-[hsl(210,80%,45%)]" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <p>Loading survey record...</p>
      </div>
    );
  }

  if (error || !draft) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 text-center space-y-4">
        <div className="p-4 rounded-xl bg-[hsl(0,75%,96%)] text-[hsl(0,72%,35%)] text-xs font-semibold">
          {error || 'Unable to open survey session.'}
        </div>
        <button
          onClick={() => router.push('/')}
          className="text-xs font-bold text-[hsl(210,80%,45%)] underline"
        >
          Return to Form Library
        </button>
      </div>
    );
  }

  const formDef = getFormDefinition(draft.formId, draft.formVersion);

  return (
    <FormRenderer
      formDef={formDef}
      initialDraft={draft}
      isEditing={isEditing}
      editSubmissionId={editSubmissionId}
      nextRevisionNumber={nextRevisionNumber}
      onNavigateHome={() => router.push('/')}
      onNavigateSyncCentre={() => router.push('/sync')}
    />
  );
}
