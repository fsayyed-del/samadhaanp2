import * as React from 'react';
import { Button, Badge } from '@aff/ui';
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
  const isSynced = item.status === 'synced';
  const isFailedRetryable = item.status === 'failed_retryable';

  return (
    <div className="max-w-xl mx-auto p-6 md:p-8 rounded-2xl border border-[hsl(215,18%,85%)] bg-white shadow-md space-y-6 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex items-center gap-4 border-b border-[hsl(215,18%,90%)] pb-5">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
            isSynced
              ? 'bg-[hsl(145,65%,92%)] text-[hsl(145,65%,30%)]'
              : 'bg-[hsl(210,80%,94%)] text-[hsl(210,80%,40%)]'
          }`}
        >
          {isSynced ? (
            <svg className="w-6 h-6" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>

        <div className="space-y-1">
          <h2 className="text-lg md:text-xl font-bold text-[hsl(220,15%,15%)]">
            {isSynced ? 'Survey Submitted & Synced' : 'Survey Saved on Device'}
          </h2>
          <p className="text-xs md:text-sm text-[hsl(215,12%,40%)]">
            {isSynced
              ? 'Your responses have been accepted by the canonical database.'
              : 'Saved on this device — ready to sync when internet is available.'}
          </p>
        </div>
      </div>

      {/* Sync Status Banner */}
      <div
        className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs ${
          isSynced
            ? 'bg-[hsl(145,60%,96%)] border-[hsl(145,50%,80%)] text-[hsl(145,65%,25%)]'
            : isFailedRetryable
              ? 'bg-[hsl(38,90%,96%)] border-[hsl(38,80%,75%)] text-[hsl(38,90%,25%)]'
              : 'bg-[hsl(210,80%,97%)] border-[hsl(210,80%,85%)] text-[hsl(210,80%,30%)]'
        }`}
      >
        <div className="flex items-center gap-2">
          <Badge status={item.status}>
            {isSynced
              ? 'Synced successfully'
              : isFailedRetryable
                ? 'Could not sync yet'
                : 'Ready to sync'}
          </Badge>
        </div>

        {!isSynced && onManualSync && (
          <Button
            size="sm"
            variant="outline"
            onClick={onManualSync}
            disabled={isSyncing}
            className="text-xs h-7 px-3 bg-white shadow-xs"
          >
            {isSyncing ? 'Syncing...' : 'Sync Now'}
          </Button>
        )}
      </div>

      {/* Audit & Submission Metadata Details */}
      <dl className="p-4 rounded-xl bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)] divide-y divide-[hsl(215,18%,90%)] text-xs space-y-2">
        <div className="flex items-center justify-between pt-1 first:pt-0">
          <dt className="font-semibold text-[hsl(215,12%,45%)]">Submission ID</dt>
          <dd className="font-mono text-[11px] text-[hsl(220,15%,20%)] select-all font-medium">
            {item.submissionId}
          </dd>
        </div>

        <div className="flex items-center justify-between pt-2">
          <dt className="font-semibold text-[hsl(215,12%,45%)]">Form Version</dt>
          <dd className="font-medium text-[hsl(220,15%,20%)]">{item.formVersion}</dd>
        </div>

        <div className="flex items-center justify-between pt-2">
          <dt className="font-semibold text-[hsl(215,12%,45%)]">Lookup Dataset Version</dt>
          <dd className="font-medium text-[hsl(220,15%,20%)]">{item.lookupDatasetVersion}</dd>
        </div>

        <div className="flex items-center justify-between pt-2">
          <dt className="font-semibold text-[hsl(215,12%,45%)]">Local Saved At</dt>
          <dd className="font-medium text-[hsl(220,15%,20%)]">
            {new Date(item.createdAt).toLocaleString()}
          </dd>
        </div>

        {item.serverAcceptedAt && (
          <div className="flex items-center justify-between pt-2">
            <dt className="font-semibold text-[hsl(215,12%,45%)]">Canonical Server Sync</dt>
            <dd className="font-medium text-[hsl(145,65%,25%)] font-semibold">
              {new Date(item.serverAcceptedAt).toLocaleString()}
            </dd>
          </div>
        )}
      </dl>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button onClick={onNewSurvey} fullWidth size="lg" className="font-bold shadow">
          Start New Survey
        </Button>
        <Button onClick={onGoToSyncCentre} variant="secondary" fullWidth size="lg">
          View Sync Centre
        </Button>
      </div>
    </div>
  );
}
