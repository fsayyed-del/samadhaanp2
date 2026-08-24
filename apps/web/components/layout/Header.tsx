'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { db } from '../../lib/db/database';

export function Header({
  activeRole,
  onRoleChange,
  activeLanguage,
  onLanguageChange,
}: {
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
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

  return (
    <header className="sticky-context-bar shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Context */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
              S2
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                Samadhaan Phase 2
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  TB Closed Settings
                </span>
              </div>
              <div className="text-xs text-slate-500 font-medium">National TB Elimination Program</div>
            </div>
          </Link>
        </div>

        {/* Primary Role Navigation */}
        <nav className="flex items-center gap-1 text-xs font-semibold">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-md transition-colors ${
              pathname === '/' ? 'bg-slate-100 text-blue-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Overview
          </Link>

          <Link
            href="/cases"
            className={`px-3 py-1.5 rounded-md transition-colors ${
              pathname.startsWith('/cases') ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            All Cases
          </Link>

          {(activeRole === 'coordinator' || activeRole === 'administrator') && (
            <Link
              href="/screening/new"
              className={`px-3 py-1.5 rounded-md transition-colors ${
                pathname.startsWith('/screening') ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              + New Screening (Phase 1)
            </Link>
          )}

          {(activeRole === 'spm_me' || activeRole === 'administrator') && (
            <Link
              href="/follow-up"
              className={`px-3 py-1.5 rounded-md transition-colors ${
                pathname.startsWith('/follow-up') ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Follow-up Queue (Phase 2)
            </Link>
          )}

          {(activeRole === 'spm_me' || activeRole === 'administrator') && (
            <Link
              href="/sheets"
              className={`px-3 py-1.5 rounded-md transition-colors ${
                pathname.startsWith('/sheets') ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Sheet Imports
            </Link>
          )}
        </nav>

        {/* Controls: Role Selector, Language, Online Status */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher */}
          <select
            value={activeLanguage}
            onChange={(e) => onLanguageChange(e.target.value as SupportedLanguage)}
            className="text-xs font-medium bg-white border border-slate-300 rounded px-2 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            title="Select Language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="gu">ગુજરાતી (Gujarati)</option>
            <option value="mr">मराठी (Marathi)</option>
          </select>

          {/* Active Operational Role Switcher */}
          <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded px-2 py-1 text-xs">
            <span className="text-slate-500 font-medium hidden sm:inline">Role:</span>
            <select
              value={activeRole}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="bg-transparent font-semibold text-slate-800 text-xs focus:outline-none cursor-pointer"
            >
              <option value="coordinator">Prison Coordinator / Peer Volunteer</option>
              <option value="spm_me">SPM / M&E</option>
              <option value="administrator">National Administrator</option>
              <option value="reporting_viewer">Reporting Viewer</option>
            </select>
          </div>

          {/* Connectivity & Outbox Badge */}
          <div className="flex items-center gap-1 text-xs font-medium">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                isOnline ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              {isOnline ? 'Online' : 'Offline'}
            </span>

            {pendingCount > 0 && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800" title="Records waiting to sync">
                {pendingCount} outbox
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
