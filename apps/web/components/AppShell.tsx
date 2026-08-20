'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { OfflineBanner } from './OfflineBanner';
import { TypewriterText } from './TypewriterText';
import { AuthProvider } from '../lib/auth/auth-context';
import { cn } from '@aff/ui';

function NavigationHeader() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Forms' },
    { href: '/sync', label: 'Sync Centre' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[hsl(215,18%,88%)] shadow-xs">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand: Official Alliance India Logo with Typewriter Subtext */}
        <Link href="/" className="flex items-center gap-3 focus:outline-hidden group" aria-label="Alliance India">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/alliance-india-logo.png"
            alt="Alliance India"
            className="h-10 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="hidden sm:block pl-3 border-l border-[hsl(215,18%,85%)]">
            <span className="text-xs text-[hsl(215,12%,35%)] leading-tight block font-semibold min-w-[270px]">
              <TypewriterText
                words={[
                  'ART Centre Mental Health Assessment',
                  'NACO ART Services Survey',
                  'Mental Health Integration Study',
                  'National Field Survey Platform',
                ]}
              />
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
      <div className="min-h-screen bg-[hsl(40,20%,98%)] text-[hsl(220,15%,15%)] flex flex-col font-sans antialiased selection:bg-[hsl(210,80%,45%)]/20">
        <OfflineBanner />
        <NavigationHeader />

        <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8">{children}</main>

        <footer className="py-4 border-t border-[hsl(215,18%,88%)] text-center text-[11px] text-[hsl(215,12%,50%)]">
          <p>Alliance India • NACO ART Centre Mental Health Needs Assessment Platform</p>
        </footer>
      </div>
    </AuthProvider>
  );
}
