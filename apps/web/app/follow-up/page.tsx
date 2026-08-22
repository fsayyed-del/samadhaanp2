'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { Header } from '../../components/layout/Header';

export default function FollowUpQueuePage() {
  const [role, setRole] = useState<UserRole>('spm_me');
  const [lang, setLang] = useState<SupportedLanguage>('en');
  const [activeQueue, setActiveQueue] = useState<string>('all');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [stateFilter, setStateFilter] = useState<string>('gujarat');

  useEffect(() => {
    fetchQueue();
  }, [activeQueue, stateFilter]);

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/follow-up/queue?state=${stateFilter}&queueType=${activeQueue}`,
        {
          headers: {
            'x-user-id': 'spm-officer-1',
            'x-user-role': role,
            'x-user-state': stateFilter,
          },
        }
      );
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
      } else {
        setItems([]);
      }
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const queueTabs = [
    { id: 'all', label: 'All Follow-up Cases', count: items.length },
    { id: 'sputum_pending', label: 'Sputum Pending' },
    { id: 'diagnosis_pending', label: 'Diagnosis Pending' },
    { id: 'treatment_pending', label: 'Treatment Pending' },
    { id: 'ltfu_review', label: 'LTFU / Outcome Review' },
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
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded border border-teal-200">
              Phase 2 Follow-up Workspace
            </span>
            <h1 className="text-xl font-extrabold text-slate-900 mt-2">
              SPM & M&E Clinical Tracking Queue
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Closed-Settings Case Management • Sputum, Diagnosis, Treatment & Outcomes
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5">
              <span className="text-slate-500">State:</span>
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="gujarat">Gujarat</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="madhya_pradesh">Madhya Pradesh</option>
                <option value="uttarakhand">Uttarakhand</option>
                <option value="mizoram">Mizoram</option>
                <option value="manipur">Manipur</option>
              </select>
            </div>

            <button
              onClick={fetchQueue}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Refresh Queue
            </button>
          </div>
        </div>

        {/* Priority Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-200 pb-3">
          {queueTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveQueue(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeQueue === tab.id
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Queue Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-8 text-center text-xs font-medium text-slate-500">
              Loading follow-up queue...
            </div>
          ) : items.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">📋</div>
              <h3 className="text-sm font-bold text-slate-800">No Cases in this Queue</h3>
              <p className="text-xs text-slate-500 mt-1">
                All symptomatic or suspected cases in {stateFilter} have been triaged or none currently meet filter criteria.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Unique ID / Inmate</th>
                    <th className="py-3 px-4">Screening Details</th>
                    <th className="py-3 px-4">Symptoms & X-Ray</th>
                    <th className="py-3 px-4">Sputum / Test</th>
                    <th className="py-3 px-4">Diagnosis & ATT</th>
                    <th className="py-3 px-4">Outcome</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {items.map((item) => (
                    <tr key={item.caseId} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-blue-700 font-mono">{item.uniqueId}</div>
                        <div className="text-slate-900 font-semibold text-xs mt-0.5">{item.inmateName}</div>
                        <div className="text-[11px] text-slate-500">
                          {item.age} yrs • {item.sex} • {item.districtCode}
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
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.xrayResult}
                        </span>
                        <div className="text-[11px] text-slate-500 mt-1">
                          {item.symptomsCount} symptom(s)
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        {item.sputumCollectionDate ? (
                          <div>
                            <div className="font-semibold text-emerald-700">
                              Collected: {item.sputumCollectionDate}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {item.testResult || 'Result Pending'}
                            </div>
                          </div>
                        ) : (
                          <span className="text-amber-600 font-semibold text-[11px]">
                            Pending Collection
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        {item.tbDiagnosed === 'yes' ? (
                          <div>
                            <span className="font-bold text-red-700">TB Confirmed</span>
                            <div className="text-[11px] text-slate-500">
                              {item.attStartDate ? `ATT Started: ${item.attStartDate}` : 'ATT Not Started'}
                            </div>
                          </div>
                        ) : item.tbDiagnosed === 'no' ? (
                          <span className="text-emerald-700 font-semibold">TB Negative</span>
                        ) : (
                          <span className="text-slate-400">Not Diagnosed</span>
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

                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/follow-up/${item.caseId}`}
                          className="px-3 py-1.5 rounded-md bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs inline-block transition-colors"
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
    </div>
  );
}
