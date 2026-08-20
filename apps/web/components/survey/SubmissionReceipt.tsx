'use client';

import * as React from 'react';
import { Button } from '@aff/ui';
import { LookupService } from '@/lib/lookups/lookup-service';
import type { SubmissionQueueItem } from '@aff/form-schema';

export interface SubmissionReceiptProps {
  item: SubmissionQueueItem;
  onNewSurvey: () => void;
  onGoToSyncCentre: () => void;
  onManualSync?: () => void;
  isSyncing?: boolean;
}

export function SubmissionReceipt({
  item,
  onNewSurvey,
  onGoToSyncCentre,
  onManualSync,
  isSyncing,
}: SubmissionReceiptProps) {
  const [showTechnicalDetails, setShowTechnicalDetails] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState(false);

  // 1. Resolve human-readable labels for facility and location
  const labels = React.useMemo(() => {
    if (item.answerLabels && item.answerLabels.q3_art_centre && item.answerLabels.q1_state) {
      return item.answerLabels;
    }
    return LookupService.resolveAnswerLabels(
      (item.payload || {}) as Record<string, any>,
      item.otherSpecifyValues,
    );
  }, [item]);

  const stateName = String(labels.q1_state || item.payload?.q1_state || 'Not Specified');
  const districtName = String(labels.q2_district || item.payload?.q2_district || 'Not Specified');
  const artCentreName = String(labels.q3_art_centre || item.payload?.q3_art_centre || 'Not Specified');
  const roleName = String(labels.q4_role || item.payload?.q4_role || '');

  // 2. Short Survey Reference (e.g. 2026-ARTC-84F8FAD)
  const shortRef = `2026-ARTC-${item.submissionId.slice(-7).toUpperCase()}`;

  // 3. User-friendly Status Determination
  const serverStatus = item.serverStatus || (item.status === 'synced' ? 'accepted' : 'pending');
  const sheetsStatus = item.sheetsStatus || (item.status === 'synced' ? 'exported' : 'pending');

  let statusText = 'Saved on this device — waiting to sync';
  let statusTone: 'success' | 'progress' | 'warning' | 'error' = 'progress';

  if (item.status === 'failed_requires_attention' || item.status === 'conflict') {
    statusText = 'Action needed — please open Submitted Surveys';
    statusTone = 'error';
  } else if (item.status === 'failed_retryable' || sheetsStatus === 'failed') {
    statusText = 'Saved on this device — we will try again automatically';
    statusTone = 'warning';
  } else if (serverStatus === 'accepted' && sheetsStatus === 'exported') {
    statusText = 'Saved securely and sent successfully';
    statusTone = 'success';
  } else if (serverStatus === 'accepted' && sheetsStatus !== 'exported') {
    statusText = 'Saved securely — report update is in progress';
    statusTone = 'success';
  } else if (item.status === 'syncing' || serverStatus === 'syncing') {
    statusText = 'Sending survey securely...';
    statusTone = 'progress';
  }

  // 4. Submitted On display
  const submittedOnText = item.serverAcceptedAt
    ? new Date(item.serverAcceptedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : 'Saved on this device — waiting for internet connection';

  const handleCopySubmissionId = async () => {
    try {
      await navigator.clipboard.writeText(item.submissionId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Fallback if clipboard API not available
    }
  };

  const isCompletedSuccess =
    serverStatus === 'accepted' || item.status === 'synced' || item.status === 'ready_to_sync';

  return (
    <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl border border-[hsl(215,18%,85%)] bg-white shadow-sm space-y-6 animate-in fade-in zoom-in-95 duration-200">
      {/* Top Header Banner */}
      <div className="flex items-start sm:items-center gap-4 pb-5 border-b border-[hsl(215,18%,90%)]">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
            statusTone === 'success'
              ? 'bg-[hsl(145,65%,92%)] text-[hsl(145,65%,30%)]'
              : statusTone === 'warning'
                ? 'bg-[hsl(40,90%,92%)] text-[hsl(40,90%,30%)]'
                : statusTone === 'error'
                  ? 'bg-[hsl(0,75%,94%)] text-[hsl(0,75%,35%)]'
                  : 'bg-[hsl(210,80%,94%)] text-[hsl(210,80%,35%)]'
          }`}
        >
          {statusTone === 'success' || isCompletedSuccess ? (
            <svg className="w-6 h-6" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>

        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[hsl(220,15%,15%)] leading-tight">
            Survey Completed Successfully
          </h2>
          <p className="text-xs sm:text-sm text-[hsl(215,12%,45%)]">
            Thank you for completing the Mental Health Assessment for your ART Centre.
          </p>
        </div>
      </div>

      {/* User-Friendly Summary Card (2-Column Desktop Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-xl bg-[hsl(215,25%,98%)] border border-[hsl(215,18%,88%)]">
        {/* 1. Survey Reference */}
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[hsl(215,12%,50%)]">
            Survey Reference
          </span>
          <p className="text-base font-bold font-mono text-[hsl(210,80%,35%)] tracking-tight">
            {shortRef}
          </p>
        </div>

        {/* 2. Status */}
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[hsl(215,12%,50%)]">
            Status
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                statusTone === 'success'
                  ? 'bg-[hsl(145,65%,45%)]'
                  : statusTone === 'warning'
                    ? 'bg-[hsl(40,90%,45%)] animate-pulse'
                    : statusTone === 'error'
                      ? 'bg-[hsl(0,75%,50%)]'
                      : 'bg-[hsl(210,80%,50%)] animate-pulse'
              }`}
            />
            <p
              className={`text-xs font-semibold leading-snug ${
                statusTone === 'success'
                  ? 'text-[hsl(145,65%,25%)]'
                  : statusTone === 'warning'
                    ? 'text-[hsl(40,90%,25%)]'
                    : statusTone === 'error'
                      ? 'text-[hsl(0,75%,35%)]'
                      : 'text-[hsl(210,80%,35%)]'
              }`}
            >
              {statusText}
            </p>
          </div>
        </div>

        {/* 3. Facility */}
        <div className="space-y-1 md:col-span-2 pt-2 border-t border-[hsl(215,18%,90%)]">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[hsl(215,12%,50%)]">
            Facility
          </span>
          <p className="text-sm font-bold text-[hsl(220,15%,20%)]">
            {artCentreName}
          </p>
          <p className="text-xs text-[hsl(215,12%,45%)]">
            {districtName}, {stateName}
            {roleName && (
              <span className="ml-2 font-medium text-[hsl(220,15%,35%)]">
                • {roleName}
              </span>
            )}
          </p>
        </div>

        {/* 4. Submitted On */}
        <div className="space-y-1 md:col-span-2 pt-2 border-t border-[hsl(215,18%,90%)]">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[hsl(215,12%,50%)]">
            Submitted On
          </span>
          <p className="text-xs font-medium text-[hsl(220,15%,25%)]">
            {submittedOnText}
          </p>
        </div>
      </div>

      {/* Manual Sync Trigger if failed or waiting */}
      {(item.status === 'failed_retryable' || item.status === 'ready_to_sync') && onManualSync && (
        <div className="flex items-center justify-between p-3 rounded-lg bg-[hsl(210,80%,97%)] border border-[hsl(210,80%,88%)] text-xs">
          <span className="text-[hsl(210,80%,30%)] font-medium">
            Internet connected? You can sync this record right now.
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={onManualSync}
            disabled={isSyncing}
            className="text-xs h-7 px-3 bg-white shadow-xs"
          >
            {isSyncing ? 'Syncing...' : 'Sync Now'}
          </Button>
        </div>
      )}

      {/* Expandable Technical Details Button */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
          className="text-xs font-semibold text-[hsl(215,12%,45%)] hover:text-[hsl(220,15%,25%)] flex items-center gap-1.5 focus:outline-hidden transition-colors"
          aria-expanded={showTechnicalDetails}
        >
          <span>{showTechnicalDetails ? 'Hide technical details' : 'View technical details'}</span>
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              showTechnicalDetails ? 'rotate-180' : ''
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Technical Details Panel (Collapsed by default) */}
        {showTechnicalDetails && (
          <div className="mt-3 p-4 rounded-xl bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)] text-xs space-y-2.5 animate-in fade-in duration-150">
            {/* Full Submission ID with Copy Button */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[hsl(215,18%,90%)]">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Full Submission ID</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-[hsl(220,15%,20%)] select-all break-all">
                  {item.submissionId}
                </span>
                <button
                  type="button"
                  onClick={handleCopySubmissionId}
                  className="px-2 py-0.5 rounded border border-[hsl(215,18%,80%)] bg-white text-[10px] font-semibold text-[hsl(220,15%,35%)] hover:bg-[hsl(215,20%,95%)] transition-colors"
                >
                  {copiedId ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Revision</span>
              <span className="font-medium text-[hsl(220,15%,20%)]">
                Revision {item.revisionNumber || 1}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Form Version</span>
              <span className="font-medium text-[hsl(220,15%,20%)]">{item.formVersion || '1.0.0'}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Lookup Dataset</span>
              <span className="font-medium text-[hsl(220,15%,20%)]">
                {item.lookupDatasetVersion || '2026.1.0'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Local Saved At</span>
              <span className="font-medium text-[hsl(220,15%,20%)]">
                {new Date(item.createdAt).toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Canonical Server Sync</span>
              <span className="font-medium text-[hsl(220,15%,20%)]">
                {item.serverAcceptedAt
                  ? new Date(item.serverAcceptedAt).toLocaleString()
                  : 'Pending network connection'}
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-[hsl(215,18%,90%)]">
              <span className="font-semibold text-[hsl(215,12%,45%)]">Sheets Export Status</span>
              <span className="font-medium text-[hsl(220,15%,20%)]">
                {sheetsStatus === 'exported'
                  ? `Exported (Row #${item.sheetRow || 'in-place'})`
                  : sheetsStatus === 'exporting'
                    ? 'Exporting in progress...'
                    : sheetsStatus === 'failed'
                      ? `Export Failed (${item.lastSheetsError || 'Pending retry'})`
                      : 'Pending export bridge'}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onGoToSyncCentre}
                className="text-[11px] font-semibold text-[hsl(210,80%,40%)] hover:underline"
              >
                View in Submitted Surveys &rarr;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User-Facing Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2 items-center">
        <div className="waves-wrapper w-full">
          <div className="waves-block">
            <div className="waves wave-1"></div>
            <div className="waves wave-2"></div>
            <div className="waves wave-3"></div>
          </div>
          <Button
            onClick={onNewSurvey}
            fullWidth
            size="lg"
            className="relative z-10 font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 bg-gradient-to-r from-[hsl(168,76%,36%)] to-[hsl(175,84%,32%)] hover:from-[hsl(168,76%,32%)] hover:to-[hsl(175,84%,28%)] text-white border border-[hsl(168,76%,30%)]"
          >
            Start New Survey
          </Button>
        </div>
        <Button onClick={onGoToSyncCentre} variant="secondary" fullWidth size="lg">
          View Submitted Surveys
        </Button>
      </div>
    </div>
  );
}
