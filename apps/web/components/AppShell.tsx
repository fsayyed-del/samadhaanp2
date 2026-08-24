'use client';

import * as React from 'react';
import { OfflineBanner } from './OfflineBanner';
import { AuthProvider } from '../lib/auth/auth-context';
import { AutoSyncProvider } from './sync/AutoSyncProvider';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AutoSyncProvider>
        <div className="min-h-screen flex flex-col font-sans antialiased selection:bg-blue-500/20">
          <OfflineBanner />
          {children}
        </div>
      </AutoSyncProvider>
    </AuthProvider>
  );
}
