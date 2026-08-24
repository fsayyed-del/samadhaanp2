'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { Header } from '../../components/layout/Header';
import { CaseDetailDrawer } from '../../components/cases/CaseDetailDrawer';

export default function FollowUpQueuePage() {
  const [role, setRole] = useState<UserRole>('spm_me');
  const [lang, setLang] = useState<SupportedLanguage>('en');

  // Filter States
  const [activeQueue, setActiveQueue] = useState<string>('all');
  const [stateFilter, setStateFilter] = useState<string>('gujarat');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Data & Error States
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  // Drawer State
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    fetchQueue();
  }, [activeQueue, stateFilter, searchQuery]);

  const fetchQueue = async () => {
    setLoading(true);
    setApiError(null);
    setAuthError(null);

    try {
      const params = new URLSearchParams();
      params.append('state', stateFilter);
      params.append('queueType', activeQueue);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());

      const res = await fetch(`/api/follow-up/queue?${params.toString()}`, {
        headers: {
          'x-user-id': 'spm-officer-1',
          'x-user-role': role,
          'x-user-state': stateFilter,
        },
      });

      if (res.status === 401 || res.status === 403) {
        setAuthError(`Authorization Denied: Your role (${role}) cannot access follow-up records for state: ${stateFilter}.`);
        setItems([]);
        return;
      }

      if (!res.ok) {
        throw new Error(`API Error (HTTP ${res.status}): Server failed to load queue data`);
      }

      const data = await res.json();
      setItems(data.items || []);
    } catch (err: any) {
      setApiError(err.message || 'Unable to connect to the Follow-up API service.');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const queueTabs = [
    { id: 'all', label: 'All Follow-up Cases', desc: 'All symptomatic / suspected cases' },
    { id: 'sputum_pending', label: 'Sputum Pending', desc: 'Sample collection required' },
    { id: 'diagnosis_pending', label: 'Diagnosis Pending', desc: 'Awaiting lab test result' },
    { id: 'treatment_pending', label: 'Treatment Pending', desc: 'TB confirmed, ATT start needed' },
    { id: 'ltfu_review', label: 'LTFU / Outcome Review', desc: 'Lost to follow-up or review' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Header
        activeRole={role}
        onRoleChange={setRole}
        activeLanguage={lang}
        onLanguageChange={setLang}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Workspace Header */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded border border-teal-200">
                Phase 2 Clinical Workspace
              </span>
              <span className="text-xs font-bold text-slate-500">
                Active Queue: {items.length} cases
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-2">
              SPM & M&E Clinical Tracking Queue
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Closed-Settings Case Management • Sputum, Diagnostic CBNAAT, ATT Initiation & Treatment Outcomes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
              <span className="text-slate-500 font-semibold">State:</span>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
              >
                <option value="all">All States</option>
                <option value="gujarat">Gujarat</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="madhya_pradesh">Madhya Pradesh</option>
                <option value="uttarakhand">Uttarakhand</option>
                <option value="mizoram">Mizoram</option>
                <option value="manipur">Manipur</option>
              </select>
            </div>

            <Link
              href="/cases"
              className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              📋 All Submitted Cases Registry
            </Link>

            <button
              onClick={fetchQueue}
              className="px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-sm transition-colors"
            >
              🔄 Refresh Queue
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 mb-6 shadow-sm flex items-center gap-3">
          <span className="text-slate-400 text-sm pl-2">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Inmate Name, Unique ID, or District..."
            className="w-full text-xs bg-transparent focus:outline-none text-slate-800 font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 font-bold pr-2"
            >
              Clear
            </button>
          )}
        </div>

        {/* Priority Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-200 pb-3">
          {queueTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveQueue(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeQueue === tab.id
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{tab.label}</span>
              {activeQueue === tab.id && (
                <span className="px-1.5 py-0.2 rounded-full bg-teal-800 text-[10px] font-mono">
                  {items.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Queue Table Container & States */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-xs font-semibold text-slate-500">
              <div className="inline-block w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mb-3" />
              <div>Loading follow-up queue for {stateFilter.toUpperCase()}...</div>
            </div>
          ) : authError ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="text-sm font-bold text-red-800">Access Restricted</h3>
              <p className="text-xs text-red-600 mt-1 max-w-md mx-auto">{authError}</p>
              <button
                onClick={fetchQueue}
                className="mt-4 px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold"
              >
                Retry
              </button>
            </div>
          ) : apiError ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">⚠️</div>
              <h3 className="text-sm font-bold text-red-800">API Query Failed</h3>
              <p className="text-xs text-red-600 mt-1 max-w-md mx-auto">{apiError}</p>
              <button
                onClick={fetchQueue}
                className="mt-4 px-4 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-xs font-bold"
              >
                Retry Query
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">📋</div>
              <h3 className="text-sm font-bold text-slate-800">No Cases in this Queue</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                {searchQuery
                  ? `No follow-up cases match "${searchQuery}".`
                  : `All symptomatic or suspected cases in ${stateFilter.toUpperCase()} have been triaged or none currently meet the ${activeQueue} filter criteria.`}
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <button
                  onClick={() => {
                    setActiveQueue('all');
                    setSearchQuery('');
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                >
                  View All Follow-up Cases
                </button>
                <Link
                  href="/cases"
                  className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold"
                >
                  View All Submitted Cases
                </Link>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Unique ID / Inmate</th>
                    <th className="py-3 px-4">Screening Details</th>
                    <th className="py-3 px-4">Symptoms & X-Ray</th>
                    <th className="py-3 px-4">Sputum / Test Status</th>
                    <th className="py-3 px-4">Diagnosis & ATT</th>
                    <th className="py-3 px-4">Outcome</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {items.map((item) => (
                    <tr key={item.caseId} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-blue-700 font-mono">{item.uniqueId}</div>
                        <div className="text-slate-900 font-bold text-xs mt-0.5">{item.inmateName}</div>
                        <div className="text-[11px] text-slate-500">
                          {item.age} yrs • {item.sex} • <span className="capitalize font-semibold">{item.stateCode} ({item.districtCode})</span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div>{item.screeningDate}</div>
                        <div className="text-[11px] text-slate-500">Sr. #{item.serialNumber}</div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-[11px] font-bold ${
                            item.xrayResult === 'Suspected_TB_CASE'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.xrayResult}
                        </span>
                        <div className="text-[11px] text-slate-500 mt-1">
                          {item.symptomsCount || item.symptoms10s?.length || 0} symptom(s)
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        {item.sputumCollectionDate ? (
                          <div>
                            <div className="font-bold text-emerald-700">
                              Collected: {item.sputumCollectionDate}
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono">
                              {item.sputumSampleId ? `ID: ${item.sputumSampleId}` : item.testType || 'CBNAAT'}
                            </div>
                          </div>
                        ) : (
                          <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                            ⏳ Pending Collection
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        {item.tbDiagnosed === 'yes' ? (
                          <div>
                            <span className="font-bold text-red-700">🚨 TB Confirmed</span>
                            <div className="text-[11px] text-slate-600">
                              {item.attStartDate ? `ATT Started: ${item.attStartDate}` : '⚠️ ATT Not Started'}
                            </div>
                          </div>
                        ) : item.tbDiagnosed === 'no' ? (
                          <span className="text-emerald-700 font-bold">✓ TB Negative</span>
                        ) : (
                          <span className="text-slate-400">Awaiting Lab Results</span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        {item.outcomeStatus ? (
                          <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-bold bg-purple-100 text-purple-800">
                            {item.outcomeStatus}
                          </span>
                        ) : (
                          <span className="text-slate-400">Active Case</span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setSelectedCaseId(item.caseId);
                            setIsDrawerOpen(true);
                          }}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                        >
                          Details
                        </button>
                        <Link
                          href={`/follow-up/${item.caseId}`}
                          className="px-3 py-1 rounded-md bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs inline-block transition-colors"
                        >
                          Manage Phase 2
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Slide-over Detail Drawer */}
      <CaseDetailDrawer
        caseId={selectedCaseId}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
