'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '../components/layout/Header';
import { db } from '../lib/db/database';

export default function FormsPage() {
  const [draftCount, setDraftCount] = useState(0);
  const [waitingCount, setWaitingCount] = useState(0);
  const [submittedCount, setSubmittedCount] = useState(0);

  useEffect(() => {
    const loadCounts = async () => {
      try {
        // 1. Check local drafts and outbox
        const drafts = await db.submissionQueue.where('status').equals('draft').count();
        setDraftCount(drafts);

        const waiting = await db.submissionQueue.where('status').equals('ready_to_sync').count();
        setWaitingCount(waiting);

        // 2. Fetch coordinator submissions count from API
        const res = await fetch('/api/submissions/my', {
          headers: {
            'x-user-id': 'coord-patel-01',
          },
        });
        if (res.ok) {
          const data = await res.json();
          setSubmittedCount(data.totalCount || 0);
        } else {
          // Fallback to local synced count
          const synced = await db.submissionQueue.where('status').equals('synced').count();
          setSubmittedCount(synced);
        }
      } catch {
        // Default count fallback
      }
    };

    loadCounts();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-between">
      <div>
        <Header activeRole="coordinator" />

        <main className="max-w-5xl mx-auto px-4 py-8">
          {/* Main Assessment Instrument Card */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              {/* Title & Subtitle */}
              <div>
                <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                  Mental Health Care for PLHIV - Need Assessment
                </h1>
                <p className="text-xs text-slate-500 mt-1 max-w-xl">
                  Authoritative digital assessment instrument for ART Centre Medical Officers and Counsellors across India.
                </p>
              </div>

              {/* Start New Survey Button with Outer Halo */}
              <div className="flex-shrink-0">
                <div className="p-1 bg-[#E6F4F1] rounded-2xl border border-[#CCECE5] inline-flex items-center">
                  <Link
                    href="/screening/new"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs sm:text-sm shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span className="w-4 h-4 rounded bg-white/20 flex items-center justify-center font-bold text-xs">
                      +
                    </span>
                    <span>Start New Survey</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* 3 Metric Summary Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-1">
              {/* Box 1: Local In-Progress Drafts */}
              <div className="border border-slate-200 rounded-xl p-3.5 sm:p-4 bg-white">
                <div className="text-[11px] font-medium text-slate-600">
                  Local In-Progress Drafts
                </div>
                <div className="text-2xl font-bold text-slate-900 mt-1">
                  {draftCount}
                </div>
              </div>

              {/* Box 2: Waiting to be Sent */}
              <div className="border border-blue-200 rounded-xl p-3.5 sm:p-4 bg-white">
                <div className="text-[11px] font-medium text-blue-700">
                  Waiting to be Sent
                </div>
                <div className="text-2xl font-bold text-blue-600 mt-1">
                  {waitingCount}
                </div>
              </div>

              {/* Box 3: Submitted Surveys */}
              <div className="border border-emerald-200 rounded-xl p-3.5 sm:p-4 bg-white">
                <div className="text-[11px] font-medium text-emerald-700">
                  Submitted Surveys
                </div>
                <div className="text-2xl font-bold text-emerald-600 mt-1">
                  {submittedCount}
                </div>
              </div>
            </div>
          </div>

          {/* In-Progress Drafts Section */}
          <div className="mt-8">
            <h2 className="text-xs font-bold text-slate-900 mb-3">
              My In-Progress Drafts ({draftCount})
            </h2>

            <div className="border border-dashed border-slate-200 rounded-xl p-10 bg-white/40 text-center flex flex-col items-center justify-center">
              {/* Document Icon */}
              <div className="w-8 h-8 text-slate-400 mb-1 flex items-center justify-center">
                <svg
                  className="w-7 h-7 stroke-current"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>

              <div className="text-xs font-bold text-slate-700 mt-1">
                No active drafts on this device
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 max-w-sm">
                When you start a survey, your edits will autosave here so you can continue anytime.
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Subtle Footer */}
      <footer className="text-center text-[10px] text-slate-400 py-6">
        Mental Health Care for PLHIV - Need Assessment • ART Centre Survey Platform
      </footer>
    </div>
  );
}
