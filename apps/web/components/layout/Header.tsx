'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { db } from '../../lib/db/database';

export function Header({
  activeRole = 'coordinator',
  activeLanguage = 'en',
  onLanguageChange,
}: {
  activeRole?: UserRole;
  activeLanguage?: SupportedLanguage;
  onLanguageChange?: (lang: SupportedLanguage) => void;
}) {
  const pathname = usePathname();
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Poll outbox count
    const checkOutbox = async () => {
      try {
        const count = await db.submissionQueue.where('status').equals('ready_to_sync').count();
        setPendingCount(count);
      } catch {
        // Dexie might be idle
      }
    };
    checkOutbox();
    const interval = setInterval(checkOutbox, 4000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  const isSpm = activeRole === 'spm_me';
  const isAdmin = activeRole === 'administrator';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Brand & Context */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-base shadow-sm">
              S2
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                Samadhaan Phase 2
                <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  TB Screening
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium">National TB Elimination Program</div>
            </div>
          </Link>
        </div>

        {/* Primary Role Navigation */}
        <nav className="flex items-center gap-1.5 text-xs font-bold">
          {/* 1. Forms (Accessible to All) */}
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              pathname === '/' || pathname === '/forms'
                ? 'bg-blue-50 text-blue-700 font-black'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Forms
          </Link>

          {/* 2. Submitted Surveys (Accessible to All) */}
          <Link
            href="/submissions"
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              pathname.startsWith('/submissions')
                ? 'bg-blue-50 text-blue-700 font-black'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Submitted Surveys
          </Link>

          {/* 3. Protected "All Records" (Only for SPM / M&E and Administrator) */}
          {(isSpm || isAdmin) && (
            <Link
              href="/cases"
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                pathname.startsWith('/cases') || pathname.startsWith('/follow-up')
                  ? 'bg-teal-50 text-teal-700 font-black'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              All Records
            </Link>
          )}

          {/* 4. Administration (Only for Administrator) */}
          {isAdmin && (
            <Link
              href="/sheets"
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                pathname.startsWith('/sheets') || pathname.startsWith('/admin')
                  ? 'bg-slate-100 text-slate-900 font-black'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Administration
            </Link>
          )}
        </nav>

        {/* Connectivity & Outbox Badge */}
        <div className="flex items-center gap-2">
          {/* Language Switcher if supported */}
          {onLanguageChange && (
            <select
              value={activeLanguage}
              onChange={(e) => onLanguageChange(e.target.value as SupportedLanguage)}
              className="text-xs font-medium bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-700 focus:outline-none"
              title="Language"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="gu">ગુજરાતી</option>
              <option value="mr">मराठी</option>
            </select>
          )}

          {/* Network & Outbox Status */}
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
              isOnline ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {isOnline ? 'Online' : 'Offline'}
          </span>

          {pendingCount > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-black bg-blue-100 text-blue-800 border border-blue-200" title="Saved offline — waiting to sync">
              {pendingCount} unsynced
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
