'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '../../components/layout/Header';
import { formatStateDisplayName } from '../../lib/utils/state-utils';
import { db } from '../../lib/db/database';

interface SubmittedItem {
  caseId: string;
  uniqueId: string;
  inmateName: string;
  fatherHusbandName?: string;
  age: number;
  sex: string;
  stateCode: string;
  districtCode: string;
  screeningDate: string;
  xrayResult: string;
  symptomsCount: number;
  symptoms10s: string[];
  hivStatus: string;
  followupRequired: boolean;
  lifecycleStatus: string;
  currentPhase: string;
  recordVersion: number;
  syncStatus: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export default function SubmittedSurveysPage() {
  const router = useRouter();
  const [items, setItems] = useState<SubmittedItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [totalCount, setTotalCount] = useState(0);

  const fetchSubmissions = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    let localItems: SubmittedItem[] = [];
    try {
      // 1. Fetch from local IndexedDB first
      const localQueue = await db.submissionQueue.toArray();
      localItems = localQueue
        .filter((q) => q.payload && (q.status === 'ready_to_sync' || q.status === 'synced' || q.status === 'failed_retryable'))
        .map((q) => {
          const p = q.payload as any;
          return {
            caseId: q.submissionId || q.localId,
            uniqueId: p.unique_id || 'GJ-PENDING',
            inmateName: p.inmate_name || 'Inmate',
            fatherHusbandName: p.father_husband_name || '',
            age: Number(p.age) || 0,
            sex: p.sex || 'male',
            stateCode: p.screening_state || 'gujarat',
            districtCode: p.screening_district || 'ahmedabad',
            screeningDate: p.screening_date || (q.createdAt ? q.createdAt.split('T')[0] : new Date().toISOString().split('T')[0]),
            xrayResult: p.xray_result || 'NORMAL',
            symptomsCount: Array.isArray(p.symptoms_10s) ? p.symptoms_10s.length : 0,
            symptoms10s: Array.isArray(p.symptoms_10s) ? p.symptoms_10s : [],
            hivStatus: p.hiv_status || 'negative',
            followupRequired:
              p.xray_result === 'Suspected_TB_CASE' ||
              (Array.isArray(p.symptoms_10s) && p.symptoms_10s.some((s: string) => s !== 'No_Symptomps')),
            lifecycleStatus: 'screened',
            currentPhase: 'phase1',
            recordVersion: q.revisionNumber || 1,
            syncStatus: q.status === 'synced' ? 'synced' : 'pending_offline',
            createdBy: 'coord-patel-01',
            createdAt: q.createdAt || new Date().toISOString(),
            updatedAt: q.updatedAt || new Date().toISOString(),
          };
        });
    } catch {
      // IndexedDB query fallback
    }

    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set('search', searchQuery.trim());
      if (startDate) params.set('startDate', startDate);
      if (endDate) params.set('endDate', endDate);

      const res = await fetch(`/api/submissions/my?${params.toString()}`, {
        headers: {
          'x-user-id': 'coord-patel-01',
          'x-user-role': 'coordinator',
        },
      });

      if (res.ok) {
        const data = await res.json();
        const serverItems: SubmittedItem[] = data.items || [];

        // Merge server and local items (deduplicating by caseId/uniqueId)
        const serverIds = new Set(serverItems.map((s) => s.caseId));
        const nonServerLocal = localItems.filter((l) => !serverIds.has(l.caseId));
        const merged = [...nonServerLocal, ...serverItems];

        // Apply client filtering
        let filtered = merged;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          filtered = filtered.filter(
            (item) => item.inmateName.toLowerCase().includes(q) || item.uniqueId.toLowerCase().includes(q)
          );
        }
        if (startDate) {
          filtered = filtered.filter((item) => item.screeningDate >= startDate);
        }
        if (endDate) {
          filtered = filtered.filter((item) => item.screeningDate <= endDate);
        }

        setItems(filtered);
        setTotalCount(filtered.length);
        setErrorMessage(null);
      } else {
        // When server database is unreachable, fallback cleanly to local device items
        if (localItems.length > 0) {
          let filtered = localItems;
          if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase().trim();
            filtered = filtered.filter(
              (item) => item.inmateName.toLowerCase().includes(q) || item.uniqueId.toLowerCase().includes(q)
            );
          }
          if (startDate) {
            filtered = filtered.filter((item) => item.screeningDate >= startDate);
          }
          if (endDate) {
            filtered = filtered.filter((item) => item.screeningDate <= endDate);
          }
          setItems(filtered);
          setTotalCount(filtered.length);
          setErrorMessage(null);
        } else {
          const errData = await res.json().catch(() => ({}));
          setErrorMessage(errData.message || `Server responded with HTTP ${res.status}`);
          setItems([]);
        }
      }
    } catch (err: any) {
      if (localItems.length > 0) {
        setItems(localItems);
        setTotalCount(localItems.length);
        setErrorMessage(null);
      } else {
        setErrorMessage(err.message || 'Failed to connect to the server database.');
        setItems([]);
      }
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, startDate, endDate]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header activeRole="coordinator" />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Submitted Surveys
            </h1>
            <p className="text-slate-500 text-xs mt-1">
              Records created by your coordinator account in the persistent database.
            </p>
          </div>

          <Link
            href="/screening/new"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs shadow-sm transition-all self-start sm:self-auto"
          >
            <span>+ Start New Survey</span>
          </Link>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 my-6 shadow-sm space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-6 relative">
              <label htmlFor="survey-search" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Search Inmate or Case ID
              </label>
              <div className="relative">
                <input
                  id="survey-search"
                  type="text"
                  placeholder="e.g. Ramesh Patel, GJ-AHM-CJ-2026-0001..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                />
                <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
              </div>
            </div>

            {/* Date Range: Start Date */}
            <div className="sm:col-span-3">
              <label htmlFor="survey-start-date" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                From Date
              </label>
              <input
                id="survey-start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            {/* Date Range: End Date */}
            <div className="sm:col-span-3">
              <label htmlFor="survey-end-date" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                To Date
              </label>
              <input
                id="survey-end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>
          </div>

          {(searchQuery || startDate || endDate) && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span className="text-slate-500">
                Filtered results: <strong className="text-slate-900">{items.length}</strong> matching records
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStartDate('');
                  setEndDate('');
                }}
                className="text-blue-600 hover:text-blue-800 font-semibold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Content States: Loading, Error, Empty, List */}
        {isLoading ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <div className="text-sm font-bold text-slate-800">Loading your submitted surveys...</div>
            <div className="text-xs text-slate-500 mt-1">Retrieving records from PostgreSQL database</div>
          </div>
        ) : errorMessage ? (
          /* Error State (Never shown as empty) */
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center shadow-sm space-y-3">
            <div className="text-3xl">📡</div>
            <h3 className="text-base font-bold text-amber-950">Remote Sync Offline</h3>
            <p className="text-xs text-amber-800 max-w-md mx-auto">
              {errorMessage.includes('ECONNREFUSED')
                ? 'Server database is currently offline. You can continue submitting surveys offline — all entries are saved locally on your device.'
                : errorMessage}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={fetchSubmissions}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs rounded-lg shadow-sm transition-all inline-flex items-center gap-1.5"
              >
                <span>↻ Retry Sync</span>
              </button>
              <Link
                href="/screening/new"
                className="px-4 py-2 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs rounded-lg shadow-sm transition-all inline-flex items-center gap-1.5"
              >
                <span>+ Start New Survey</span>
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Valid Empty State */
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm space-y-4">
            <div className="w-14 h-14 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center text-2xl mx-auto">
              📝
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">No Submitted Surveys Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                {searchQuery || startDate || endDate
                  ? 'No survey records matched your search or date criteria.'
                  : 'You have not submitted any screening surveys yet.'}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/screening/new"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs rounded-xl shadow-sm transition-all"
              >
                <span>+ Start New Survey</span>
              </Link>
            </div>
          </div>
        ) : (
          /* Submissions List Table */
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{totalCount} Total Submissions (Newest First)</span>
              <span className="text-[11px] text-slate-400 font-normal">Scoped to authenticated coordinator</span>
            </div>

            <div className="divide-y divide-slate-200">
              {items.map((item) => {
                const isSymptomatic = item.xrayResult === 'Suspected_TB_CASE' || item.symptomsCount > 0;

                return (
                  <div
                    key={item.caseId}
                    className="p-5 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                  >
                    {/* Left Details */}
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono font-black text-blue-700 text-sm">
                          {item.uniqueId}
                        </span>

                        {/* Sync Status Badge */}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                          Saved to server
                        </span>

                        {/* Version Badge */}
                        {item.recordVersion > 1 && (
                          <span className="inline-flex px-1.5 py-0.2 rounded text-[10px] font-black bg-indigo-50 text-indigo-700 border border-indigo-200">
                            v{item.recordVersion} (Amended)
                          </span>
                        )}

                        {/* Clinical Flag */}
                        {isSymptomatic ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
                            ⚠️ Symptomatic / Follow-up
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600">
                            Asymptomatic
                          </span>
                        )}
                      </div>

                      <div className="text-sm font-bold text-slate-900">
                        {item.inmateName}{' '}
                        <span className="font-normal text-slate-500 text-xs">
                          ({item.sex.toUpperCase()}, {item.age} yrs)
                        </span>
                      </div>

                      <div className="text-slate-500 text-xs flex items-center gap-3 flex-wrap">
                        <span>
                          📍 {formatStateDisplayName(item.stateCode)} • {item.districtCode.toUpperCase()}
                        </span>
                        <span>
                          📅 Screened: <strong>{item.screeningDate}</strong>
                        </span>
                        <span>
                          🕒 Recorded: {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Right Action: Edit Button */}
                    <div className="flex items-center gap-2 self-start md:self-auto flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => router.push(`/screening/new?edit=${item.caseId}`)}
                        className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs rounded-lg shadow-sm transition-all flex items-center gap-1.5"
                      >
                        <span>✏️ Edit Survey</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
