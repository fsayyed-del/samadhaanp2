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
  const [isReachable, setIsReachable] = React.useState<boolean>(true);
  const [lastCheckTime, setLastCheckTime] = React.useState<string>('');
  const [expandedId, setExpandedId] = React.useState<string | null>(null);
  const [viewingItem, setViewingItem] = React.useState<SubmissionQueueItem | null>(null);

  const loadQueue = React.useCallback(async () => {
    try {
      const q = await SubmissionService.listQueue();
      setItems(q);
      const reachability = await checkApiReachability();
      setIsReachable(reachability.isReachable);
      setLastCheckTime(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('[SyncCentre] Error loading queue:', err);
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
    setIsSyncing(true);
    try {
      await ClientSyncEngine.processQueue();
      await loadQueue();
    } finally {
      setIsSyncing(false);
    }
  };

  const handleRetrySingle = async (item: SubmissionQueueItem) => {
    setIsSyncing(true);
    try {
      await ClientSyncEngine.syncSingleItem(item);
      await loadQueue();
    } finally {
      setIsSyncing(false);
    }
  };

  const handleEditSubmission = (item: SubmissionQueueItem) => {
    router.push(`/survey/edit-${item.submissionId}`);
  };

  const pendingCount = items.filter(
    (i) => i.status === 'ready_to_sync' || i.status === 'failed_retryable',
  ).length;
  const syncedCount = items.filter((i) => i.status === 'synced').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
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

      {/* Header & Status Card */}
      <Card className="p-6 bg-white border border-[hsl(215,18%,82%)] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[hsl(215,18%,90%)] pb-4">
          <div>
            <h2 className="text-lg font-bold text-[hsl(220,15%,15%)] flex items-center gap-2">
              <svg className="w-5 h-5 text-[hsl(210,80%,45%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Synchronization Centre
            </h2>
            <p className="text-xs text-[hsl(215,12%,40%)] mt-0.5">
              Manage outbox records, review complete submissions, and track amendments with full revision history.
            </p>
          </div>

          <Button
            onClick={handleSyncAll}
            disabled={isSyncing || pendingCount === 0 || !isReachable}
            size="default"
            className="font-bold px-6 shadow-sm flex-shrink-0"
          >
            {isSyncing ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Syncing Outbox...
              </span>
            ) : (
              `Sync All Pending (${pendingCount})`
            )}
          </Button>
        </div>

        {/* Server Reachability Status */}
        <div className="flex items-center justify-between text-xs px-3.5 py-2.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)]">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isReachable ? 'bg-[hsl(145,65%,45%)]' : 'bg-[hsl(0,72%,48%)]'
              }`}
            />
            <span className="font-semibold text-[hsl(220,15%,20%)]">
              API Connection: {isReachable ? 'Online & Reachable' : 'Offline / Unreachable'}
            </span>
          </div>
          {lastCheckTime && (
            <span className="text-[11px] text-[hsl(215,12%,50%)]">
              Checked at {lastCheckTime}
            </span>
          )}
        </div>
      </Card>

      {/* Outbox Items List */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[hsl(220,15%,20%)]">
            Device Submissions ({items.length})
          </h3>
          <span className="text-xs text-[hsl(215,12%,45%)] font-medium">
            {syncedCount} Synced • {pendingCount} Pending
          </span>
        </div>

        {items.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-[hsl(215,18%,85%)] text-center space-y-1 bg-white">
            <p className="text-xs font-semibold text-[hsl(220,15%,25%)]">No survey submissions yet</p>
            <p className="text-[11px] text-[hsl(215,12%,50%)]">
              Submissions will appear here with transparent sync states as surveys are completed.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const isExpanded = expandedId === item.localId;
              const serverStatus: 'accepted' | 'synced' | 'syncing' | 'pending' | 'failed' =
                item.serverStatus ||
                (item.status === 'synced'
                  ? 'accepted'
                  : item.status === 'syncing'
                    ? 'syncing'
                    : item.status === 'ready_to_sync'
                      ? 'pending'
                      : 'failed');
              const sheetsStatus = item.sheetsStatus || (item.status === 'synced' ? 'exported' : 'pending');
              const isAmended = (item.revisionNumber || 1) > 1;

              return (
                <Card
                  key={item.localId}
                  className="p-4 sm:p-5 border-[hsl(215,18%,85%)] hover:border-[hsl(215,18%,75%)] transition-colors shadow-xs space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* 1. Server Status Badge */}
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1.5 border ${
                            serverStatus === 'accepted' || serverStatus === 'synced'
                              ? 'bg-[hsl(145,60%,94%)] text-[hsl(145,65%,25%)] border-[hsl(145,60%,80%)]'
                              : serverStatus === 'syncing'
                                ? 'bg-[hsl(210,80%,94%)] text-[hsl(210,80%,30%)] border-[hsl(210,80%,80%)]'
                                : serverStatus === 'failed'
                                  ? 'bg-[hsl(0,72%,94%)] text-[hsl(0,72%,35%)] border-[hsl(0,72%,80%)]'
                                  : 'bg-[hsl(215,20%,94%)] text-[hsl(215,15%,35%)] border-[hsl(215,18%,80%)]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              serverStatus === 'accepted' || serverStatus === 'synced'
                                ? 'bg-[hsl(145,65%,45%)]'
                                : serverStatus === 'syncing'
                                  ? 'bg-[hsl(210,80%,50%)] animate-ping'
                                  : serverStatus === 'failed'
                                    ? 'bg-[hsl(0,72%,50%)]'
                                    : 'bg-[hsl(215,15%,60%)]'
                            }`}
                          />
                          Server: {serverStatus === 'accepted' || serverStatus === 'synced' ? 'Accepted' : serverStatus === 'syncing' ? 'Syncing...' : serverStatus === 'failed' ? 'Failed' : 'Pending'}
                        </span>

                        {/* 2. Google Sheets Status Badge */}
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1.5 border ${
                            sheetsStatus === 'exported'
                              ? 'bg-[hsl(160,60%,94%)] text-[hsl(160,70%,25%)] border-[hsl(160,60%,80%)]'
                              : sheetsStatus === 'exporting'
                                ? 'bg-[hsl(40,90%,94%)] text-[hsl(40,90%,30%)] border-[hsl(40,90%,80%)]'
                                : sheetsStatus === 'failed'
                                  ? 'bg-[hsl(0,72%,94%)] text-[hsl(0,72%,35%)] border-[hsl(0,72%,80%)]'
                                  : 'bg-[hsl(215,20%,94%)] text-[hsl(215,15%,35%)] border-[hsl(215,18%,80%)]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              sheetsStatus === 'exported'
                                ? 'bg-[hsl(160,70%,40%)]'
                                : sheetsStatus === 'exporting'
                                  ? 'bg-[hsl(40,90%,50%)] animate-pulse'
                                  : sheetsStatus === 'failed'
                                    ? 'bg-[hsl(0,72%,50%)]'
                                    : 'bg-[hsl(215,15%,60%)]'
                            }`}
                          />
                          Sheets: {sheetsStatus === 'exported' ? `Exported ${item.sheetRow ? `(Row ${item.sheetRow})` : ''}` : sheetsStatus === 'exporting' ? 'Exporting...' : sheetsStatus === 'failed' ? 'Export Failed' : 'Pending Export'}
                        </span>

                        {isAmended && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[hsl(210,80%,92%)] text-[hsl(210,80%,30%)] border border-[hsl(210,80%,85%)]">
                            Revision {item.revisionNumber}
                          </span>
                        )}

                        <span className="text-xs font-mono text-[hsl(220,15%,35%)] font-semibold truncate max-w-[200px]">
                          ID: {item.submissionId.slice(0, 8)}...
                        </span>
                      </div>

                      <p className="text-[11px] text-[hsl(215,12%,45%)]">
                        Saved: {new Date(item.createdAt).toLocaleString()}
                        {item.lastEditedAt && (
                          <span> • Edited: {new Date(item.lastEditedAt).toLocaleString()}</span>
                        )}
                        {item.retryCount > 0 && <span> • Retries: {item.retryCount}</span>}
                      </p>
                    </div>

                    {/* Action Buttons: View, Edit, Retry, Details */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setViewingItem(item)}
                        className="text-xs h-8 px-3 font-semibold"
                      >
                        View
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditSubmission(item)}
                        className="text-xs h-8 px-3 font-semibold"
                      >
                        Edit
                      </Button>

                      {sheetsStatus !== 'exported' && (
                        <Button
                          size="sm"
                          onClick={() => handleRetrySingle(item)}
                          disabled={isSyncing || !isReachable}
                          className="text-xs h-8 px-3 font-semibold"
                        >
                          Sync to Sheets
                        </Button>
                      )}

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setExpandedId(isExpanded ? null : item.localId)}
                        className="text-xs h-8 px-2.5 text-[hsl(215,12%,45%)]"
                      >
                        {isExpanded ? 'Hide' : 'Audit'}
                      </Button>
                    </div>
                  </div>

                  {/* Diagnostic / Revision details */}
                  {isExpanded && (
                    <div className="p-3.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)] text-xs space-y-2 pt-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="font-semibold text-[hsl(215,12%,45%)] block">
                            Full Submission UUID:
                          </span>
                          <span className="font-mono text-[hsl(220,15%,20%)] break-all select-all font-medium">
                            {item.submissionId}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[hsl(215,12%,45%)] block">
                            Active Idempotency Key:
                          </span>
                          <span className="font-mono text-[hsl(220,15%,20%)] break-all select-all font-medium">
                            {item.idempotencyKey}
                          </span>
                        </div>
                      </div>

                      {item.editReason && (
                        <div className="p-2.5 rounded bg-[hsl(210,80%,97%)] border border-[hsl(210,80%,85%)] text-[hsl(210,80%,25%)]">
                          <span className="font-bold block">Latest Edit Reason (Revision {item.revisionNumber}):</span>
                          <span>{item.editReason}</span>
                        </div>
                      )}

                      {item.lastSheetsError && (
                        <div className="p-2.5 rounded bg-[hsl(0,72%,96%)] border border-[hsl(0,72%,80%)] text-[hsl(0,72%,35%)]">
                          <span className="font-bold block">Sheets Sync Error:</span>
                          <span>{item.lastSheetsError}</span>
                        </div>
                      )}

                      {item.lastSafeErrorMessage && (
                        <div className="p-2.5 rounded bg-[hsl(38,90%,96%)] border border-[hsl(38,80%,80%)] text-[hsl(38,90%,25%)]">
                          <span className="font-bold block">Status Note:</span>
                          <span>{item.lastSafeErrorMessage}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] font-semibold text-[hsl(215,12%,40%)] pt-1 border-t border-[hsl(215,18%,90%)]">
                        <span>Server Status: {serverStatus.toUpperCase()}</span>
                        <span>Google Sheets Status: {sheetsStatus.toUpperCase()} {item.sheetRow ? `(Row ${item.sheetRow})` : ''}</span>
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
