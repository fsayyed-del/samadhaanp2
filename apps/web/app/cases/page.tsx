'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { Header } from '../../components/layout/Header';
import { CaseDetailDrawer } from '../../components/cases/CaseDetailDrawer';

export default function AllCasesPage() {
  const [role, setRole] = useState<UserRole>('coordinator');
  const [lang, setLang] = useState<SupportedLanguage>('en');

  // Filter States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stateFilter, setStateFilter] = useState<string>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [phaseFilter, setPhaseFilter] = useState<string>('all');

  // Data States
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  // Drawer State
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    fetchCases();
  }, [stateFilter, districtFilter, phaseFilter, searchQuery]);

  const fetchCases = async () => {
    setLoading(true);
    setApiError(null);
    setAuthError(null);

    try {
      const params = new URLSearchParams();
      if (stateFilter && stateFilter !== 'all') params.append('state', stateFilter);
      if (districtFilter && districtFilter !== 'all') params.append('district', districtFilter);
      if (phaseFilter && phaseFilter !== 'all') params.append('phase', phaseFilter);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());

      const res = await fetch(`/api/cases?${params.toString()}`, {
        headers: {
          'x-user-id': 'active-session-user',
          'x-user-role': role,
        },
      });

      if (res.status === 401 || res.status === 403) {
        setAuthError('Authorization error: You do not have permission to view records in this scope.');
        setCases([]);
        return;
      }

      if (!res.ok) {
        throw new Error(`API error (HTTP ${res.status}): Failed to retrieve cases`);
      }

      const data = await res.json();
      setCases(data.cases || []);
    } catch (err: any) {
      setApiError(err.message || 'Unable to connect to the Samadhaan Phase 2 server.');
      setCases([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDrawer = (caseId: string) => {
    setSelectedCaseId(caseId);
    setIsDrawerOpen(true);
  };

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
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                Master Cases Registry
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Total: {cases.length} records
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-2">
              All Submitted Screening Cases
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Comprehensive registry of all Phase 1 and Phase 2 inmate records across closed settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/screening/new"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center gap-1.5"
            >
              ➕ Start New Screening
            </Link>

            <Link
              href="/follow-up"
              className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center gap-1.5"
            >
              🩺 Follow-up Queue →
            </Link>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {/* Global Search Input */}
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Search Inmate, Case ID, or Date
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type name, unique ID, district, or date (e.g. Ramesh, GJ-AHM, 2026-08)..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* State Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                State Filter
              </label>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setDistrictFilter('all');
                }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="all">All States (India)</option>
                <option value="gujarat">Gujarat</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="madhya_pradesh">Madhya Pradesh</option>
                <option value="uttarakhand">Uttarakhand</option>
                <option value="mizoram">Mizoram</option>
                <option value="manipur">Manipur</option>
              </select>
            </div>

            {/* District Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                District Filter
              </label>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="all">All Districts</option>
                <option value="ahmedabad">Ahmedabad</option>
                <option value="surat">Surat</option>
                <option value="vadodara">Vadodara</option>
                <option value="rajkot">Rajkot</option>
                <option value="pune">Pune</option>
                <option value="nagpur">Nagpur</option>
                <option value="mumbai">Mumbai</option>
                <option value="bhopal">Bhopal</option>
                <option value="dehradun">Dehradun</option>
              </select>
            </div>

            {/* Phase / Category Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Clinical Category
              </label>
              <select
                value={phaseFilter}
                onChange={(e) => setPhaseFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="phase1">Phase 1 Asymptomatic (Screened)</option>
                <option value="phase2">Phase 2 Follow-up Active (Symptomatic/Suspected)</option>
                <option value="closed">Closed / Final Outcome Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table & States */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-xs font-semibold text-slate-500">
              <div className="inline-block w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
              <div>Loading cases from database...</div>
            </div>
          ) : authError ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="text-sm font-bold text-red-800">Access Restricted</h3>
              <p className="text-xs text-red-600 mt-1 max-w-md mx-auto">{authError}</p>
              <button
                onClick={fetchCases}
                className="mt-4 px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold"
              >
                Retry Request
              </button>
            </div>
          ) : apiError ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">⚠️</div>
              <h3 className="text-sm font-bold text-red-800">API Connection Error</h3>
              <p className="text-xs text-red-600 mt-1 max-w-md mx-auto">{apiError}</p>
              <button
                onClick={fetchCases}
                className="mt-4 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
              >
                Retry Query
              </button>
            </div>
          ) : cases.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-3xl mb-2">📋</div>
              <h3 className="text-sm font-bold text-slate-800">No Records Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                {searchQuery
                  ? `No cases match search query "${searchQuery}".`
                  : `No screening submissions found for the selected state and category filters.`}
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStateFilter('all');
                    setPhaseFilter('all');
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                >
                  Clear All Filters
                </button>
                <Link
                  href="/screening/new"
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
                >
                  + Add New Screening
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
                    <th className="py-3 px-4">Category / Status</th>
                    <th className="py-3 px-4">Last Updated</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {cases.map((c) => (
                    <tr key={c.caseId} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-blue-700 font-mono text-xs">{c.uniqueId}</div>
                        <div className="text-slate-900 font-bold text-xs mt-0.5">{c.inmateName}</div>
                        <div className="text-[11px] text-slate-500">
                          {c.age} yrs • {c.sex} • <span className="capitalize">{c.stateCode} ({c.districtCode})</span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800">{c.screeningDate}</div>
                        <div className="text-[11px] text-slate-500">Sr #{c.serialNumber}</div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-[11px] font-bold ${
                            c.xrayResult === 'Suspected_TB_CASE'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {c.xrayResult}
                        </span>
                        <div className="text-[11px] text-slate-500 mt-1">
                          {c.symptomsCount || c.symptoms10s?.length || 0} symptom(s)
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        {c.followupRequired ? (
                          <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                            🩺 Phase 2 Active ({c.lifecycleStatus})
                          </span>
                        ) : (
                          <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600">
                            Phase 1 (Screened)
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-slate-500 text-[11px]">
                        {new Date(c.updatedAt || c.createdAt).toLocaleDateString()}
                      </td>

                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenDrawer(c.caseId)}
                          className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors"
                        >
                          Quick View
                        </button>

                        {c.followupRequired && (
                          <Link
                            href={`/follow-up/${c.caseId}`}
                            className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs inline-block transition-colors"
                          >
                            Manage Phase 2
                          </Link>
                        )}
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
