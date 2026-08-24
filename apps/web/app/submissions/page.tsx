'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '../../components/layout/Header';
import { formatStateDisplayName } from '../../lib/utils/state-utils';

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

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Server responded with HTTP ${res.status}`);
      }

      const data = await res.json();
      setItems(data.items || []);
      setTotalCount(data.totalCount || 0);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to connect to the server database.');
      setItems([]);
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

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Submitted Surveys
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Records created by your coordinator account in the persistent database.
            </p>
          </div>

          <Link
            href="/screening/new"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
          >
            <span>➕ Start New Survey</span>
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
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center shadow-sm space-y-3">
            <div className="text-3xl">⚠️</div>
            <h3 className="text-base font-bold text-red-900">Database Connection Failed</h3>
            <p className="text-xs text-red-700 max-w-md mx-auto">{errorMessage}</p>
            <button
              type="button"
              onClick={fetchSubmissions}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow-sm transition-all inline-flex items-center gap-1.5"
            >
              <span>↻ Retry Query</span>
            </button>
          </div>
        ) : items.length === 0 ? (
          /* Valid Empty State */
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm space-y-4">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto shadow-inner">
              📝
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">No Submitted Surveys Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                {searchQuery || startDate || endDate
                  ? 'No survey records matched your search or date criteria.'
                  : 'You have not submitted any inmate screening surveys yet.'}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/screening/new"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
              >
                <span>➕ Start New Survey</span>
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
