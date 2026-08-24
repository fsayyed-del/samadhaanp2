'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { db } from '../../lib/db/database';
import { ClientSyncEngine } from '../../lib/sync/sync-engine';
import { CaseDetailDrawer } from '../cases/CaseDetailDrawer';

export interface RecentSubmissionItem {
  id: string;
  submissionId: string;
  uniqueId: string;
  inmateName: string;
  stateCode: string;
  districtCode: string;
  screeningDate: string;
  createdAt: string;
  syncStatus: 'synced' | 'ready_to_sync' | 'failed' | 'syncing';
  serverStatus?: string;
  sheetsStatus?: string;
  lastError?: string;
  followupRequired?: boolean;
}

export function MyRecentSubmissions({
  activeStateFilter = 'all',
  onStateFilterChange,
}: {
  activeStateFilter?: string;
  onStateFilterChange?: (state: string) => void;
}) {
  const [submissions, setSubmissions] = useState<RecentSubmissionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    try {
      // 1. Fetch from Local IndexedDB
      let localItems: any[] = [];
      try {
        localItems = await db.submissionQueue.toArray();
      } catch {
        // Fallback if IndexedDB is not active in SSR
      }

      // 2. Fetch from Server API
      let serverItems: any[] = [];
      try {
        const res = await fetch('/api/cases?limit=30');
        if (res.ok) {
          const data = await res.json();
          serverItems = data.cases || [];
        }
      } catch {
        // Offline
      }

      // 3. Merge Local and Server Submissions (de-duplicate by submissionId / caseId)
      const mergedMap = new Map<string, RecentSubmissionItem>();

      // Server records
      for (const s of serverItems) {
        mergedMap.set(s.caseId, {
          id: s.caseId,
          submissionId: s.caseId,
          uniqueId: s.uniqueId,
          inmateName: s.inmateName,
          stateCode: s.stateCode,
          districtCode: s.districtCode,
          screeningDate: s.screeningDate,
          createdAt: s.createdAt,
          syncStatus: 'synced',
          serverStatus: 'accepted',
          followupRequired: s.followupRequired,
        });
      }

      // Local IndexedDB records (overlay local sync status)
      for (const l of localItems) {
        const p = l.payload || {};
        const subId = l.submissionId || l.localId;
        const isServerAccepted = l.serverStatus === 'accepted' || l.status === 'synced';
        const isFailed = l.status === 'failed_requires_attention' || l.status === 'failed_retryable';
        const isSending = l.status === 'syncing';

        const existing = mergedMap.get(subId);
        mergedMap.set(subId, {
          id: l.localId,
          submissionId: subId,
          uniqueId: p.unique_id || p.uniqueId || existing?.uniqueId || `CASE-${subId.slice(0, 8)}`,
          inmateName: p.inmate_name || p.inmateName || existing?.inmateName || 'Local Inmate Submission',
          stateCode: p.screening_state || p.stateCode || existing?.stateCode || 'gujarat',
          districtCode: p.screening_district || p.districtCode || existing?.districtCode || 'ahmedabad',
          screeningDate: p.screening_date || p.screeningDate || existing?.screeningDate || new Date().toISOString().split('T')[0],
          createdAt: l.createdAt || existing?.createdAt || new Date().toISOString(),
          syncStatus: isServerAccepted ? 'synced' : isSending ? 'syncing' : isFailed ? 'failed' : 'ready_to_sync',
          serverStatus: l.serverStatus,
          sheetsStatus: l.sheetsStatus,
          lastError: l.lastSafeErrorMessage || l.lastSheetsError,
          followupRequired: p.xray_result === 'Suspected_TB_CASE' || existing?.followupRequired,
        });
      }

      const list = Array.from(mergedMap.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setSubmissions(list.slice(0, 20));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubmissions();
    const interval = setInterval(loadSubmissions, 5000);
    return () => clearInterval(interval);
  }, [loadSubmissions]);

  const handleSyncAll = async () => {
    setIsSyncing(true);
    try {
      await ClientSyncEngine.processQueue();
      await loadSubmissions();
    } finally {
      setIsSyncing(false);
    }
  };

  const handleOpenDrawer = (caseId: string) => {
    setSelectedCaseId(caseId);
    setIsDrawerOpen(true);
  };

  const pendingCount = submissions.filter((s) => s.syncStatus !== 'synced').length;

  // Check if active state filter is currently hiding any of the recent submissions
  const hiddenByStateFilter =
    activeStateFilter !== 'all' &&
    submissions.filter(
      (s) => s.stateCode.toLowerCase() !== activeStateFilter.toLowerCase()
    );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-base">📋</span>
            <h2 className="text-base font-extrabold text-slate-900">
              My Recent Submissions
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700">
              {submissions.length} latest
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time activity log of your screening submissions across on-device storage and cloud database.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {pendingCount > 0 && (
            <button
              onClick={handleSyncAll}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5"
            >
              {isSyncing ? (
                <>
                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Syncing...</span>
                </>
              ) : (
                <>
                  <span>🔄</span>
                  <span>Sync {pendingCount} Pending</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={loadSubmissions}
            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Scope / Filter Warning Banner */}
      {hiddenByStateFilter && hiddenByStateFilter.length > 0 && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs flex items-center justify-between gap-2 text-amber-900">
          <div className="flex items-center gap-2">
            <span>ℹ️</span>
            <span>
              <strong>{hiddenByStateFilter.length}</strong> of your recent submissions belong to other states ({Array.from(new Set(hiddenByStateFilter.map(s => s.stateCode.toUpperCase()))).join(', ')}) and are hidden by the current state filter (<strong>{activeStateFilter.toUpperCase()}</strong>).
            </span>
          </div>
          {onStateFilterChange && (
            <button
              onClick={() => onStateFilterChange('all')}
              className="px-2.5 py-1 bg-amber-200 hover:bg-amber-300 text-amber-950 rounded font-bold text-xs flex-shrink-0"
            >
              Show All States
            </button>
          )}
        </div>
      )}

      {/* Submissions List */}
      {loading && submissions.length === 0 ? (
        <div className="py-12 text-center text-xs font-semibold text-slate-500">
          <div className="inline-block w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-2" />
          <div>Loading your recent submissions...</div>
        </div>
      ) : submissions.length === 0 ? (
        <div className="py-10 text-center text-xs space-y-2">
          <div className="text-3xl">📝</div>
          <div className="font-bold text-slate-800">No submissions recorded yet</div>
          <p className="text-slate-500 max-w-sm mx-auto">
            When you complete and save a survey screening form, it will immediately appear here.
          </p>
          <Link
            href="/screening/new"
            className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs mt-2"
          >
            + Start First Screening
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {submissions.map((item) => {
            const isSynced = item.syncStatus === 'synced';
            const isFailed = item.syncStatus === 'failed';
            const isSyncingItem = item.syncStatus === 'syncing';

            return (
              <div
                key={item.id || item.submissionId}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-blue-700 text-xs">
                      {item.uniqueId}
                    </span>

                    {/* Sync Status Badge */}
                    {isSynced ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        Synced to Database
                      </span>
                    ) : isSyncingItem ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
                        Sending to Server…
                      </span>
                    ) : isFailed ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-red-100 text-red-800 border border-red-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        Sync failed — Retry
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                        Saved offline — waiting to sync
                      </span>
                    )}

                    {item.followupRequired && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-teal-100 text-teal-800">
                        Phase 2 Follow-up Active
                      </span>
                    )}
                  </div>

                  <div className="font-bold text-slate-900 text-sm">
                    {item.inmateName}
                  </div>

                  <div className="text-[11px] text-slate-500 flex items-center gap-2">
                    <span className="capitalize font-semibold text-slate-700">
                      {item.stateCode} ({item.districtCode})
                    </span>
                    <span>•</span>
                    <span>Screened: {item.screeningDate}</span>
                    <span>•</span>
                    <span className="font-mono">
                      {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  {item.lastError && (
                    <div className="text-[11px] text-red-700 font-medium">
                      Note: {item.lastError}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  {!isSynced && !isSyncingItem && (
                    <button
                      onClick={handleSyncAll}
                      className="px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors"
                    >
                      Sync Now
                    </button>
                  )}

                  <button
                    onClick={() => handleOpenDrawer(item.submissionId || item.id)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
                  >
                    Open Case →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Drawer */}
      <CaseDetailDrawer
        caseId={selectedCaseId}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
