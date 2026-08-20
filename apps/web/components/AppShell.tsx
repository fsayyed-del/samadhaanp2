'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { OfflineBanner } from './OfflineBanner';
import { AuthProvider, useAuth } from '../lib/auth/auth-context';
import { cn } from '@aff/ui';

function PreviewModeBanner() {
  const isPreview =
    process.env.NEXT_PUBLIC_APP_ENV === 'preview' ||
    !process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL === '';

  if (!isPreview) return null;

  return (
    <aside aria-label="Environment Notice" className="bg-[hsl(38,92%,50%)] text-[hsl(220,15%,15%)] px-4 py-1.5 text-center text-xs font-semibold flex items-center justify-center gap-2 border-b border-[hsl(38,80%,40%)]">
      <span className="inline-block w-2 h-2 rounded-full bg-[hsl(220,15%,15%)] animate-pulse" />
      <span>Preview mode — submissions are not sent to the server.</span>
    </aside>
  );
}

function NavigationHeader() {
  const pathname = usePathname();
  const { user, setDevRole } = useAuth();

  const navLinks = [
    { href: '/', label: 'Forms' },
    { href: '/sync', label: 'Sync Centre' },
    { href: '/settings', label: 'Settings' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[hsl(215,18%,88%)] shadow-xs">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 focus:outline-hidden">
          <div className="w-8 h-8 rounded-lg bg-[hsl(210,80%,45%)] flex items-center justify-center text-white font-bold text-sm shadow-xs">
            AF
          </div>
          <div>
            <span className="font-bold text-sm text-[hsl(220,15%,15%)] leading-none block">
              Alliance Field Forms
            </span>
            <span className="text-[10px] text-[hsl(215,12%,45%)] leading-none block mt-0.5 font-medium">
              ART Centre Mental Health Assessment
            </span>
          </div>
        </Link>

        {/* Navigation & User Identity */}
        <div className="flex items-center gap-3">
          <nav className="flex items-center gap-1 sm:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors',
                    isActive
                      ? 'bg-[hsl(210,80%,95%)] text-[hsl(210,80%,35%)]'
                      : 'text-[hsl(220,15%,35%)] hover:bg-[hsl(215,20%,94%)]',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* User Profile / Role Selector */}
          {user && (
            <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-[hsl(215,18%,88%)]">
              <span className="text-[11px] text-[hsl(215,12%,45%)]">Role:</span>
              <select
                aria-label="Current User Role"
                value={user.roles[0] || 'enumerator'}
                onChange={(e) => setDevRole(e.target.value as any)}
                className="text-[11px] font-bold bg-[hsl(215,20%,95%)] text-[hsl(220,15%,20%)] px-2 py-0.5 rounded border border-[hsl(215,18%,82%)] focus:outline-hidden"
              >
                <option value="enumerator">Enumerator</option>
                <option value="supervisor">Supervisor</option>
                <option value="administrator">Administrator</option>
                <option value="reporting_viewer">Viewer</option>
              </select>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[hsl(40,20%,98%)] text-[hsl(220,15%,15%)] flex flex-col font-sans antialiased selection:bg-[hsl(210,80%,45%)]/20">
        <PreviewModeBanner />
        <OfflineBanner />
        <NavigationHeader />

        <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8">{children}</main>

        <footer className="py-4 border-t border-[hsl(215,18%,88%)] text-center text-[11px] text-[hsl(215,12%,50%)]">
          <p>Alliance Field Forms • NACO ART Centre Mental Health Needs Assessment Platform</p>
        </footer>
      </div>
    </AuthProvider>
  );
}
