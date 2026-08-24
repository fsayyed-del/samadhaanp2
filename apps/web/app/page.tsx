'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../components/layout/Header';

export default function FormsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header activeRole="coordinator" />

      <main className="max-w-3xl mx-auto px-4 py-16 sm:py-24">
        {/* Simplified Forms Container */}
        <div className="text-center space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Prison Screening & Case Detection
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Active Screening Forms
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-lg mx-auto">
              Initiate new TB screening surveys for inmates and individuals in closed settings.
            </p>
          </div>

          {/* Prominent Action Only: START NEW SURVEY */}
          <div className="max-w-xl mx-auto">
            <Link
              href="/screening/new"
              className="group block p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 border border-blue-500 text-left relative overflow-hidden"
            >
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/20 text-white text-xs font-bold uppercase tracking-wider">
                    <span>Phase 1 Screening Form</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                    START NEW SURVEY
                  </h2>
                  <p className="text-blue-100 text-xs sm:text-sm max-w-md">
                    Register inmate demographics, capture 10S TB symptom checklist, and record X-ray findings.
                  </p>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform flex-shrink-0 shadow-inner">
                  ➕
                </div>
              </div>

              {/* Decorative Accent */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            </Link>
          </div>

          {/* Direct link to Submitted Surveys */}
          <div className="pt-2">
            <Link
              href="/submissions"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-700 transition-colors"
            >
              <span>📋 View your past submitted surveys</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
