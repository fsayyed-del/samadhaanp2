'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { UserRole } from '@aff/contracts';

export function Header({
  activeRole = 'coordinator',
}: {
  activeRole?: UserRole;
  activeLanguage?: string;
  onLanguageChange?: (lang: any) => void;
}) {
  const pathname = usePathname();
  const isSpm = activeRole === 'spm_me';
  const isAdmin = activeRole === 'administrator';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Clean Branding */}
        <Link href="/" className="text-slate-900 font-bold text-sm sm:text-base tracking-tight hover:opacity-90 transition-opacity">
          ART Centre Survey Platform
        </Link>

        {/* Navigation Tabs matching reference UI */}
        <nav className="flex items-center gap-2 text-xs font-semibold">
          <Link
            href="/"
            className={`px-3 py-1 rounded-md transition-colors ${
              pathname === '/' || pathname === '/forms'
                ? 'bg-sky-100 text-sky-700 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Forms
          </Link>

          <Link
            href="/submissions"
            className={`px-3 py-1 rounded-md transition-colors ${
              pathname.startsWith('/submissions')
                ? 'bg-sky-100 text-sky-700 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Submitted Surveys
          </Link>

          {/* Protected Links for SPM / Admin */}
          {(isSpm || isAdmin) && (
            <Link
              href="/cases"
              className={`px-3 py-1 rounded-md transition-colors ${
                pathname.startsWith('/cases') || pathname.startsWith('/follow-up')
                  ? 'bg-teal-50 text-teal-700 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              All Records
            </Link>
          )}

          {isAdmin && (
            <Link
              href="/sheets"
              className={`px-3 py-1 rounded-md transition-colors ${
                pathname.startsWith('/sheets') || pathname.startsWith('/admin')
                  ? 'bg-slate-100 text-slate-900 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Administration
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
