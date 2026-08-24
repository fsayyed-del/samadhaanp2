'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Header } from '../../../components/layout/Header';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const caseId = searchParams.get('caseId') || 'N/A';
  const uniqueId = searchParams.get('uniqueId') || 'N/A';
  const state = searchParams.get('state') || 'gujarat';
  const district = searchParams.get('district') || 'ahmedabad';
  const inmateName = searchParams.get('inmateName') || 'Screened Inmate';
  const followup = searchParams.get('followup') === 'true';
  const synced = searchParams.get('synced') === 'true';
  const submittedAt = searchParams.get('submittedAt') || new Date().toLocaleString();

  const [role, setRole] = React.useState<UserRole>('coordinator');
  const [lang, setLang] = React.useState<SupportedLanguage>('en');

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Header
        activeRole={role}
        onRoleChange={setRole}
        activeLanguage={lang}
        onLanguageChange={setLang}
      />

      <main className="max-w-3xl mx-auto px-4 py-10">
        {/* Success Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm text-center">
          {/* Animated Success Badge */}
          <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-300 rounded-full flex items-center justify-center mx-auto text-3xl mb-4 shadow-sm text-emerald-700">
            ✓
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            Survey Submission Confirmed
          </span>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 tracking-tight">
            Case Successfully Registered
          </h1>

          <p className="text-sm text-slate-600 mt-1 max-w-lg mx-auto">
            The TB screening record has been validated, assigned an authoritative Unique ID, and stored in the Samadhaan Phase 2 database.
          </p>

          {/* Key Reference Details Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-6 text-left space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Phase 2 Unique ID / Case Number
                </span>
                <div className="text-lg sm:text-xl font-mono font-black text-blue-700 mt-0.5">
                  {uniqueId}
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Sync Status
                </span>
                <div className="mt-0.5">
                  {synced ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                      Synced to Database
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                      <span className="w-2 h-2 rounded-full bg-amber-600" />
                      Saved Locally (IndexedDB)
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 font-medium">Inmate / Patient Name:</span>
                <div className="font-bold text-slate-900 text-sm mt-0.5">{inmateName}</div>
              </div>

              <div>
                <span className="text-slate-500 font-medium">Geographic Location:</span>
                <div className="font-bold text-slate-800 capitalize mt-0.5">
                  {state.toUpperCase()} • {district.toUpperCase()}
                </div>
              </div>

              <div>
                <span className="text-slate-500 font-medium">Submission Timestamp:</span>
                <div className="font-mono text-slate-700 mt-0.5">{submittedAt}</div>
              </div>

              <div>
                <span className="text-slate-500 font-medium">Clinical Classification:</span>
                <div className="mt-0.5">
                  {followup ? (
                    <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                      ⚠️ Symptomatic / Phase 2 Follow-up Required
                    </span>
                  ) : (
                    <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-700">
                      Phase 1 Asymptomatic (Screened)
                    </span>
                  )}
                </div>
              </div>

              <div className="sm:col-span-2 pt-2 border-t border-slate-200/60 font-mono text-[11px] text-slate-400">
                System UUID: {caseId}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {followup ? (
              <Link
                href={`/follow-up/${caseId}`}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                🩺 Open in Follow-up Workspace →
              </Link>
            ) : null}

            <Link
              href="/cases"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300 transition-all flex items-center justify-center gap-1.5"
            >
              📋 View All Submitted Cases
            </Link>

            <Link
              href="/screening/new"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              ➕ Start Next Screening
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center text-xs font-semibold text-slate-500">
          Loading submission details...
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
