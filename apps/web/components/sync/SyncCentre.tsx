'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@aff/ui';
import { SubmissionService } from '../../lib/sync/submission-service';
import { ClientSyncEngine } from '../../lib/sync/sync-engine';
import { checkApiReachability } from '../../lib/sync/reachability';
import { ArtCentreSurveyV1 } from '@aff/form-schema';
import { SubmissionViewModal } from './SubmissionViewModal';
import type { SubmissionQueueItem } from '@aff/form-schema';

export function SyncCentre() {
  const router = useRouter();
  const [items, setItems] = React.useState<SubmissionQueueItem[]>([]);
  const [isSyncing, setIsSyncing] = React.useState<boolean>(false);
  const [syncingItemId, setSyncingItemId] = React.useState<string | null>(null);
  const [isReachable, setIsReachable] = React.useState<boolean>(true);
  const [isOnline, setIsOnline] = React.useState<boolean>(true);
  const [lastCheckTime, setLastCheckTime] = React.useState<string>('');
  const [expandedId, setExpandedId] = React.useState<string | null>(null);
  const [viewingItem, setViewingItem] = React.useState<SubmissionQueueItem | null>(null);
  const [screenReaderAnnouncement, setScreenReaderAnnouncement] = React.useState<string>('');
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const loadQueue = React.useCallback(async () => {
    try {
      const q = await SubmissionService.listQueue();
      setItems(q);
      const online = typeof navigator !== 'undefined' ? navigator.onLine : true;
      setIsOnline(online);
      const reachability = await checkApiReachability();
      setIsReachable(reachability.isReachable);
      setLastCheckTime(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('[SyncCentre] Error loading surveys:', err);
    }
  }, []);

  React.useEffect(() => {
    loadQueue();
    const handleSyncComplete = () => {
      loadQueue();
    };
    window.addEventListener('aff:sync_completed', handleSyncComplete);
    const interval = setInterval(loadQueue, 5000);
    return () => {
      window.removeEventListener('aff:sync_completed', handleSyncComplete);
      clearInterval(interval);
    };
  }, [loadQueue]);

  const handleSyncAll = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setScreenReaderAnnouncement('Sending all waiting surveys for reporting.');
    try {
      await ClientSyncEngine.processQueue();
      await loadQueue();
      setScreenReaderAnnouncement('All surveys processed.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleRetrySingle = async (item: SubmissionQueueItem) => {
    if (isSyncing || syncingItemId) return;
    setIsSyncing(true);
    setSyncingItemId(item.localId);
    setScreenReaderAnnouncement(`Sending survey ${getShortReference(item.submissionId)}.`);
    try {
      await ClientSyncEngine.syncSingleItem(item);
      await loadQueue();
      setScreenReaderAnnouncement(`Survey ${getShortReference(item.submissionId)} processed.`);
    } finally {
      setIsSyncing(false);
      setSyncingItemId(null);
    }
  };

  const handleEditSubmission = (item: SubmissionQueueItem) => {
    router.push(`/survey/edit-${item.submissionId}`);
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  // Helper to format short human-readable survey reference (e.g. 2026-ARTC-1403)
  const getShortReference = (submissionId: string): string => {
    if (!submissionId) return '2026-ARTC-0000';
    const clean = submissionId.replace(/[^a-zA-Z0-9]/g, '');
    const suffix = clean.length >= 4 ? clean.slice(-4).toUpperCase() : clean.toUpperCase().padStart(4, '0');
    return `2026-ARTC-${suffix}`;
  };

  const pendingCount = items.filter(
    (i) =>
      i.status === 'ready_to_sync' ||
      i.status === 'failed_retryable' ||
      i.status === 'syncing' ||
      (i.sheetsStatus && i.sheetsStatus !== 'exported'),
  ).length;

  const syncedCount = items.filter(
    (i) => (i.serverStatus === 'accepted' || i.status === 'synced') && i.sheetsStatus === 'exported',
  ).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Screen Reader Live Announcements */}
      <div className="sr-only" aria-live="polite">
        {screenReaderAnnouncement}
      </div>

      {/* Read-only Submission View Modal */}
      {viewingItem && (
        <SubmissionViewModal
          item={viewingItem}
          formDef={ArtCentreSurveyV1}
          onClose={() => setViewingItem(null)}
          onEdit={() => {
            const target = viewingItem;
            setViewingItem(null);
            handleEditSubmission(target);
          }}
        />
      )}

      {/* Header & Connection Card */}
      <Card className="p-6 bg-white border border-[hsl(215,18%,82%)] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[hsl(215,18%,90%)] pb-4">
          <div>
            <h2 className="text-lg font-bold text-[hsl(220,15%,15%)] flex items-center gap-2">
              <svg className="w-5 h-5 text-[hsl(210,80%,45%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Submitted Surveys
            </h2>
            <p className="text-xs text-[hsl(215,12%,40%)] mt-0.5">
              View your submitted surveys and check whether they have been safely sent for reporting.
            </p>
          </div>

          {/* Top Action: Send Pending Surveys (Hidden when 0 waiting) */}
          {pendingCount > 0 && (
            <Button
              onClick={handleSyncAll}
              disabled={isSyncing || !isReachable}
              size="default"
              className="font-bold px-6 shadow-sm flex-shrink-0 bg-[hsl(210,80%,45%)] hover:bg-[hsl(210,80%,40%)] text-white"
            >
              {isSyncing ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending surveys…
                </span>
              ) : (
                `Send ${pendingCount} Pending Survey${pendingCount === 1 ? '' : 's'}`
              )}
            </Button>
          )}
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-between text-xs px-3.5 py-2.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)]">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                !isOnline
                  ? 'bg-[hsl(40,90%,50%)]'
                  : isReachable
                    ? 'bg-[hsl(145,65%,45%)]'
                    : 'bg-[hsl(0,72%,48%)]'
              }`}
            />
            <span className="font-semibold text-[hsl(220,15%,20%)]">
              {!isOnline
                ? 'No internet connection'
                : isReachable
                  ? 'Connection: Working'
                  : 'Connection unavailable'}
            </span>
          </div>
          {lastCheckTime && (
            <span className="text-[11px] text-[hsl(215,12%,50%)]">
              Last checked at {lastCheckTime}
            </span>
          )}
        </div>
      </Card>

      {/* Your Surveys List */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <h3 className="text-sm font-bold text-[hsl(220,15%,20%)]">
            Your Surveys ({items.length})
          </h3>
          <span className="text-xs text-[hsl(215,12%,45%)] font-medium">
            {syncedCount} added to the report • {pendingCount} waiting
          </span>
        </div>

        {items.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-[hsl(215,18%,85%)] text-center space-y-1.5 bg-white">
            <p className="text-xs font-semibold text-[hsl(220,15%,25%)]">No submitted surveys yet</p>
            <p className="text-[11px] text-[hsl(215,12%,50%)] max-w-md mx-auto">
              When you complete a survey, it will appear here so you can check that it has been safely sent for reporting.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const isExpanded = expandedId === item.localId;
              const isItemSyncing = isSyncing && syncingItemId === item.localId;

              const isServerAccepted = item.serverStatus === 'accepted' || item.status === 'synced';
              const isSheetsExported = item.sheetsStatus === 'exported';
              const isFailed = item.status === 'failed_requires_attention' || item.status === 'failed_retryable' || item.sheetsStatus === 'failed';
              const isSending = item.status === 'syncing' || item.serverStatus === 'syncing' || item.sheetsStatus === 'exporting' || isItemSyncing;

              const revisionCount = item.revisionNumber || 1;
              const isAmended = revisionCount > 1;
              const shortRef = getShortReference(item.submissionId);

              // Plain operational helper text for ART Centre staff
              let helperText = 'This survey is saved on this device and will be sent when internet is available.';
              if (isSheetsExported && isServerAccepted) {
                helperText = 'The latest survey information is now available in the reporting sheet.';
              } else if (item.status === 'failed_retryable' || item.sheetsStatus === 'failed') {
                helperText = 'Your survey is safe. We will try again automatically.';
              } else if (item.status === 'failed_requires_attention') {
                helperText = 'Please open this survey and follow the instructions to complete sending.';
              } else if (isServerAccepted && !isSheetsExported) {
                helperText = 'The survey is saved securely. It will appear in the reporting sheet shortly.';
              }

              return (
                <Card
                  key={item.localId}
                  className="p-4 sm:p-5 border-[hsl(215,18%,85%)] hover:border-[hsl(215,18%,75%)] transition-colors shadow-xs space-y-3"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-2 flex-1">
                      {/* Top Row Badges & Survey Reference */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* 1. Server Security Status Badge */}
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1.5 border ${
                            isServerAccepted
                              ? 'bg-[hsl(145,60%,94%)] text-[hsl(145,65%,25%)] border-[hsl(145,60%,80%)]'
                              : isSending
                                ? 'bg-[hsl(210,80%,94%)] text-[hsl(210,80%,30%)] border-[hsl(210,80%,80%)]'
                                : isFailed
                                  ? 'bg-[hsl(0,72%,94%)] text-[hsl(0,72%,35%)] border-[hsl(0,72%,80%)]'
                                  : 'bg-[hsl(40,90%,94%)] text-[hsl(40,90%,30%)] border-[hsl(40,90%,80%)]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isServerAccepted
                                ? 'bg-[hsl(145,65%,45%)]'
                                : isSending
                                  ? 'bg-[hsl(210,80%,50%)] animate-ping'
                                  : isFailed
                                    ? 'bg-[hsl(0,72%,50%)]'
                                    : 'bg-[hsl(40,90%,50%)]'
                            }`}
                          />
                          {isServerAccepted ? 'Saved securely' : isSending ? 'Sending…' : isFailed ? 'Could not update' : 'Saved on this device'}
                        </span>

                        {/* 2. Reporting Sheet Status Badge */}
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1.5 border ${
                            isSheetsExported
                              ? 'bg-[hsl(160,60%,94%)] text-[hsl(160,70%,25%)] border-[hsl(160,60%,80%)]'
                              : isSending
                                ? 'bg-[hsl(210,80%,94%)] text-[hsl(210,80%,30%)] border-[hsl(210,80%,80%)]'
                                : item.sheetsStatus === 'failed'
                                  ? 'bg-[hsl(0,72%,94%)] text-[hsl(0,72%,35%)] border-[hsl(0,72%,80%)]'
                                  : 'bg-[hsl(215,20%,94%)] text-[hsl(215,15%,35%)] border-[hsl(215,18%,80%)]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isSheetsExported
                                ? 'bg-[hsl(160,70%,40%)]'
                                : isSending
                                  ? 'bg-[hsl(210,80%,50%)] animate-pulse'
                                  : item.sheetsStatus === 'failed'
                                    ? 'bg-[hsl(0,72%,50%)]'
                                    : 'bg-[hsl(215,15%,60%)]'
                            }`}
                          />
                          {isSheetsExported
                            ? 'Added to the report'
                            : isSending
                              ? 'Sending…'
                              : item.sheetsStatus === 'failed'
                                ? 'Could not update the report'
                                : 'Waiting to appear in the report'}
                        </span>

                        {/* 3. Revision Text */}
                        {isAmended && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[hsl(210,80%,92%)] text-[hsl(210,80%,30%)] border border-[hsl(210,80%,85%)]">
                            Updated {revisionCount} times
                          </span>
                        )}

                        {/* 4. Human-Readable Survey Reference */}
                        <span className="text-xs font-semibold text-[hsl(220,15%,25%)]">
                          Survey reference: <strong className="font-bold text-[hsl(220,15%,15%)]">{shortRef}</strong>
                        </span>
                      </div>

                      {/* Operational Helper Text */}
                      <p className="text-xs text-[hsl(215,12%,35%)] leading-relaxed">
                        {helperText}
                      </p>

                      {/* Timestamps */}
                      <p className="text-[11px] text-[hsl(215,12%,50%)]">
                        Saved on {new Date(item.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}{' '}
                        at {new Date(item.createdAt).toLocaleTimeString(undefined, { timeStyle: 'short' })}
                        {item.lastEditedAt && (
                          <span>
                            {' '}• Last updated on {new Date(item.lastEditedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}{' '}
                            at {new Date(item.lastEditedAt).toLocaleTimeString(undefined, { timeStyle: 'short' })}
                          </span>
                        )}
                      </p>
                    </div>

                    {/* Action Buttons: View, Edit, Send to Report, History */}
                    <div className="flex items-center gap-1.5 flex-wrap self-start lg:self-center">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setViewingItem(item)}
                        className="text-xs h-8 px-3 font-semibold"
                        aria-label={`View survey ${shortRef}`}
                      >
                        View
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditSubmission(item)}
                        className="text-xs h-8 px-3 font-semibold"
                        aria-label={`Edit survey ${shortRef}`}
                      >
                        Edit
                      </Button>

                      {/* Send to Report Button (Waiting items only) */}
                      {!isSheetsExported ? (
                        <Button
                          size="sm"
                          onClick={() => handleRetrySingle(item)}
                          disabled={isSyncing || !isReachable}
                          className="text-xs h-8 px-3 font-semibold bg-[hsl(210,80%,45%)] hover:bg-[hsl(210,80%,40%)] text-white"
                          aria-label={`Send survey ${shortRef} to report`}
                        >
                          {isItemSyncing ? 'Sending…' : 'Send to Report'}
                        </Button>
                      ) : (
                        <span className="text-xs font-semibold px-2.5 py-1 text-emerald-700 bg-emerald-50 rounded-md border border-emerald-200 inline-flex items-center gap-1">
                          <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          Added to Report
                        </span>
                      )}

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setExpandedId(isExpanded ? null : item.localId)}
                        className="text-xs h-8 px-2.5 text-[hsl(215,12%,45%)]"
                        aria-expanded={isExpanded}
                        aria-label={`Toggle history for survey ${shortRef}`}
                      >
                        {isExpanded ? 'Hide' : 'History'}
                      </Button>
                    </div>
                  </div>

                  {/* Expandable Technical Details & History */}
                  {isExpanded && (
                    <div className="p-3.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)] text-xs space-y-2.5 pt-3">
                      <div className="flex items-center justify-between pb-1.5 border-b border-[hsl(215,18%,90%)]">
                        <span className="font-bold text-[hsl(220,15%,20%)] text-[11px] uppercase tracking-wider">
                          Technical details & History
                        </span>
                        <span className="text-[10px] text-[hsl(215,12%,50%)]">
                          Reference: {shortRef}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="font-semibold text-[hsl(215,12%,45%)] block">
                            Full Submission ID:
                          </span>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="font-mono text-[hsl(220,15%,20%)] break-all select-all font-medium">
                              {item.submissionId}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyId(item.submissionId)}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-[hsl(215,20%,90%)] hover:bg-[hsl(215,20%,85%)] text-[hsl(220,15%,25%)] font-semibold transition-colors flex-shrink-0"
                            >
                              {copiedId === item.submissionId ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                        </div>

                        <div>
                          <span className="font-semibold text-[hsl(215,12%,45%)] block">
                            Revision Number:
                          </span>
                          <span className="font-medium text-[hsl(220,15%,20%)]">
                            Revision {revisionCount} {isAmended ? `(Updated ${revisionCount} times)` : '(Original submission)'}
                          </span>
                        </div>
                      </div>

                      {item.editReason && (
                        <div className="p-2.5 rounded bg-[hsl(210,80%,97%)] border border-[hsl(210,80%,85%)] text-[hsl(210,80%,25%)] text-[11px]">
                          <span className="font-bold block">Reason for Update (Revision {item.revisionNumber}):</span>
                          <span>{item.editReason}</span>
                        </div>
                      )}

                      {item.lastSheetsError && (
                        <div className="p-2.5 rounded bg-[hsl(0,72%,96%)] border border-[hsl(0,72%,80%)] text-[hsl(0,72%,35%)] text-[11px]">
                          <span className="font-bold block">Reporting Update Note:</span>
                          <span>{item.lastSheetsError}</span>
                        </div>
                      )}

                      {item.lastSafeErrorMessage && (
                        <div className="p-2.5 rounded bg-[hsl(38,90%,96%)] border border-[hsl(38,80%,80%)] text-[hsl(38,90%,25%)] text-[11px]">
                          <span className="font-bold block">Status Note:</span>
                          <span>{item.lastSafeErrorMessage}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] font-semibold text-[hsl(215,12%,40%)] pt-1 border-t border-[hsl(215,18%,90%)]">
                        <span>Form Version: {item.formVersion || '1.0.0'}</span>
                        <span>
                          {item.sheetRow ? `Report Row: ${item.sheetRow}` : 'Report Status: In queue'}
                        </span>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
