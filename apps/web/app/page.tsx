'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { Header } from '../components/layout/Header';
import { MyRecentSubmissions } from '../components/coordinator/MyRecentSubmissions';
import { db } from '../lib/db/database';

export default function HomePage() {
  const [role, setRole] = useState<UserRole>('coordinator');
  const [lang, setLang] = useState<SupportedLanguage>('en');
  const [draftCount, setDraftCount] = useState<number>(0);
  const [queueCount, setQueueCount] = useState<number>(0);
  const [metrics, setMetrics] = useState<{
    totalCases: number;
    phase1Only: number;
    phase2Active: number;
    casesClosed: number;
    followupRequired: number;
  }>({
    totalCases: 0,
    phase1Only: 0,
    phase2Active: 0,
    casesClosed: 0,
    followupRequired: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const drafts = await db.drafts.count();
        setDraftCount(drafts);
        const queue = await db.submissionQueue.where('status').equals('ready_to_sync').count();
        setQueueCount(queue);

        // Fetch live server metrics
        const res = await fetch('/api/admin/metrics', {
          headers: {
            'x-user-id': 'admin-user',
            'x-user-role': 'administrator',
          },
        });
        if (res.ok) {
          const data = await res.json();
          setMetrics(data);
        }
      } catch {
        // Fallback for offline mode
      }
    };
    loadStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Header
        activeRole={role}
        onRoleChange={setRole}
        activeLanguage={lang}
        onLanguageChange={setLang}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
              <span>🇮🇳 National TB Elimination Program</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Samadhaan Phase 2
            </h1>
            <p className="text-slate-600 text-sm mt-2 leading-relaxed">
              Offline-first case management for TB screening, X-ray evaluation, sputum testing, diagnosis, treatment initiation, and outcome tracking in closed settings.
            </p>
          </div>

          {/* Quick Action Matrix Based on Current Active Role */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/cases"
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 shadow-sm transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl mb-2">📋</div>
                <h3 className="font-bold text-base text-slate-900">All Cases Registry</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Search and inspect all submitted Phase 1 and Phase 2 records across closed settings.
                </p>
              </div>
              <div className="mt-4 text-xs font-bold text-blue-700 group-hover:underline flex items-center gap-1">
                Open Master Registry →
              </div>
            </Link>

            {role === 'coordinator' || role === 'administrator' ? (
              <Link
                href="/screening/new"
                className="p-5 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-2xl mb-2">➕</div>
                  <h3 className="font-bold text-base text-white">Start New Screening (Phase 1)</h3>
                  <p className="text-xs text-blue-100 mt-1">
                    Register inmate, record 10S symptoms, X-ray result, and calculate Unique ID.
                  </p>
                </div>
                <div className="mt-4 text-xs font-bold text-blue-200 group-hover:text-white flex items-center gap-1">
                  Open Screening Form →
                </div>
              </Link>
            ) : null}

            {role === 'spm_me' || role === 'administrator' ? (
              <Link
                href="/follow-up"
                className="p-5 rounded-xl bg-gradient-to-br from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="text-2xl mb-2">🩺</div>
                  <h3 className="font-bold text-base text-white">Follow-up Workspace (Phase 2)</h3>
                  <p className="text-xs text-teal-100 mt-1">
                    Manage sputum collection, CBNAAT test results, ATT start, and outcomes.
                  </p>
                </div>
                <div className="mt-4 text-xs font-bold text-teal-200 group-hover:text-white flex items-center gap-1">
                  Open Clinical Queue →
                </div>
              </Link>
            ) : null}
          </div>
        </div>

        {/* Operational Overview Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Cases Screened</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{metrics.totalCases || 0}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Phase 1 Records</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Follow-up Required</div>
            <div className="text-2xl font-black text-amber-700 mt-1">{metrics.followupRequired || 0}</div>
            <div className="text-[11px] text-amber-600 mt-0.5">Symptomatic / X-Ray Suspected</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Active in Follow-up</div>
            <div className="text-2xl font-black text-teal-700 mt-1">{metrics.phase2Active || 0}</div>
            <div className="text-[11px] text-teal-600 mt-0.5">Phase 2 Workspace</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Cases Closed / Completed</div>
            <div className="text-2xl font-black text-emerald-700 mt-1">{metrics.casesClosed || 0}</div>
            <div className="text-[11px] text-emerald-600 mt-0.5">Structured Final Outcome</div>
          </div>
        </div>

        {/* My Recent Submissions Panel */}
        <div className="mb-8">
          <MyRecentSubmissions />
        </div>

        {/* Local Storage & Device Offline Health Banner */}
        <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="font-semibold text-slate-800">
              IndexedDB Local Storage: <span className="font-bold text-slate-900">{draftCount} Drafts</span> • <span className="font-bold text-slate-900">{queueCount} Pending Sync Items</span>
            </span>
          </div>
          <div className="text-slate-500 font-medium">
            All fieldwork entries are stored transactionally on-device and auto-sync when connected.
          </div>
        </div>
      </main>
    </div>
  );
}
