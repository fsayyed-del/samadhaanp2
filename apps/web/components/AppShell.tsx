'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { OfflineBanner } from './OfflineBanner';
import { AuthProvider } from '../lib/auth/auth-context';
import { AutoSyncProvider } from './sync/AutoSyncProvider';
import { cn } from '@aff/ui';

function NavigationHeader() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Forms' },
    { href: '/sync', label: 'Submitted Surveys' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[hsl(215,18%,88%)] shadow-xs">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand: ART Centre Survey Platform */}
        <Link href="/" className="flex items-center gap-3 focus:outline-hidden group" aria-label="ART Centre Survey Platform">
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold text-[hsl(220,15%,15%)] leading-tight tracking-tight">
              ART Centre Survey Platform
            </span>
          </div>
        </Link>

        {/* Standard User-Facing Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-1.5 rounded-md text-xs font-semibold transition-colors',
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
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AutoSyncProvider>
        <div className="min-h-screen bg-[hsl(40,20%,98%)] text-[hsl(220,15%,15%)] flex flex-col font-sans antialiased selection:bg-[hsl(210,80%,45%)]/20">
          <OfflineBanner />
          <NavigationHeader />

          <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8">{children}</main>

          <footer className="py-4 border-t border-[hsl(215,18%,88%)] text-center text-[11px] text-[hsl(215,12%,50%)]">
            <p>Mental Health Care for PLHIV - Need Assessment • ART Centre Survey Platform</p>
          </footer>
        </div>
      </AutoSyncProvider>
    </AuthProvider>
  );
}
