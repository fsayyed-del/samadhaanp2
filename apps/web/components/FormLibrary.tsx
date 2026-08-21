'use client';

import * as React from 'react';
import { Card, Button } from '@aff/ui';
import { DraftCard } from './DraftCard';
import { DraftService } from '../lib/drafts/draft-service';
import { SubmissionService } from '../lib/sync/submission-service';
import { LATEST_FORM_VERSION } from '@aff/form-schema';
import type { DraftRecord, SubmissionQueueItem } from '@aff/form-schema';

export interface FormLibraryProps {
  onStartNewSurvey: () => void;
  onResumeDraft: (localId: string) => void;
  onGoToSyncCentre: () => void;
}

export function FormLibrary({
  onStartNewSurvey,
  onResumeDraft,
  onGoToSyncCentre,
}: FormLibraryProps) {
  const [drafts, setDrafts] = React.useState<DraftRecord[]>([]);
  const [queueItems, setQueueItems] = React.useState<SubmissionQueueItem[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const loadData = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const [dList, qList] = await Promise.all([
        DraftService.listDrafts(),
        SubmissionService.listQueue(),
      ]);
      setDrafts(dList);
      setQueueItems(qList);
    } catch (err) {
      console.error('[FormLibrary] Error loading local data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadData();
    const handleSyncComplete = () => {
      loadData();
    };
    window.addEventListener('aff:sync_completed', handleSyncComplete);
    return () => {
      window.removeEventListener('aff:sync_completed', handleSyncComplete);
    };
  }, [loadData]);

  const handleDeleteDraft = async (localId: string) => {
    await DraftService.deleteDraft(localId);
    loadData();
  };

  const pendingSyncCount = queueItems.filter(
    (item) => item.status === 'ready_to_sync' || item.status === 'failed_retryable',
  ).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Featured Primary Form Card */}
      <Card className="p-6 md:p-8 bg-white border border-[hsl(215,18%,82%)] shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[hsl(215,18%,90%)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-lg md:text-xl font-bold text-[hsl(220,15%,15%)] leading-snug">
              {LATEST_FORM_VERSION.title}
            </h2>

            <p className="text-xs md:text-sm text-[hsl(215,12%,40%)] leading-relaxed">
              {LATEST_FORM_VERSION.description}
            </p>
          </div>

          <div className="waves-wrapper self-center md:self-start my-2 md:my-0">
            <div className="waves-block">
              <div className="waves wave-1"></div>
              <div className="waves wave-2"></div>
              <div className="waves wave-3"></div>
            </div>
            <Button
              size="lg"
              onClick={onStartNewSurvey}
              className="relative z-10 font-bold px-8 py-3.5 bg-gradient-to-r from-[hsl(168,76%,36%)] to-[hsl(175,84%,32%)] hover:from-[hsl(168,76%,32%)] hover:to-[hsl(175,84%,28%)] text-white shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 rounded-xl border border-[hsl(168,76%,30%)] flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              <span>Start New Survey</span>
            </Button>
          </div>
        </div>

        {/* Operational Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-3.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)]">
            <span className="text-[11px] font-semibold text-[hsl(215,12%,45%)] block">
              Local In-Progress Drafts
            </span>
            <span className="text-xl font-bold text-[hsl(220,15%,15%)] tabular-nums">
              {drafts.length}
            </span>
          </div>

          <div
            onClick={onGoToSyncCentre}
            className="p-3.5 rounded-lg bg-[hsl(210,80%,98%)] border border-[hsl(210,80%,85%)] cursor-pointer hover:bg-[hsl(210,80%,95%)] transition-colors"
          >
            <span className="text-[11px] font-semibold text-[hsl(210,80%,35%)] block">
              Waiting to be Sent
            </span>
            <span className="text-xl font-bold text-[hsl(210,80%,30%)] tabular-nums">
              {pendingSyncCount}
            </span>
          </div>

          <div
            onClick={onGoToSyncCentre}
            className="p-3.5 rounded-lg bg-[hsl(145,60%,97%)] border border-[hsl(145,50%,85%)] col-span-2 sm:col-span-1 cursor-pointer hover:bg-[hsl(145,60%,94%)] transition-colors"
          >
            <span className="text-[11px] font-semibold text-[hsl(145,65%,28%)] block">
              Submitted Surveys
            </span>
            <span className="text-xl font-bold text-[hsl(145,65%,25%)] tabular-nums">
              {queueItems.length}
            </span>
          </div>
        </div>
      </Card>

      {/* In-Progress Drafts Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[hsl(220,15%,15%)]">
            My In-Progress Drafts ({drafts.length})
          </h3>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-xs text-[hsl(215,12%,50%)]">
            Loading local drafts...
          </div>
        ) : drafts.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-[hsl(215,18%,85%)] text-center space-y-2 bg-white/50">
            <svg className="w-8 h-8 text-[hsl(215,12%,60%)] mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-xs font-semibold text-[hsl(220,15%,30%)]">No active drafts on this device</p>
            <p className="text-[11px] text-[hsl(215,12%,50%)]">
              When you start a survey, your edits will autosave here so you can continue anytime.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {drafts.map((d) => (
              <DraftCard
                key={d.localId}
                draft={d}
                onResume={onResumeDraft}
                onDelete={handleDeleteDraft}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
