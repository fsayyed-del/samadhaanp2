'use client';

import * as React from 'react';

export function OfflineBanner() {
  const [isOnline, setIsOnline] = React.useState<boolean>(true);
  const [showReconnected, setShowReconnected] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      const timer = setTimeout(() => setShowReconnected(false), 3500);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowReconnected(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline && !showReconnected) return null;

  if (showReconnected) {
    return (
      <aside
        aria-label="Reconnected Notification"
        className="bg-[hsl(145,65%,38%)] text-white text-xs font-semibold px-4 py-2 flex items-center justify-between shadow-xs sticky top-0 z-50 animate-in slide-in-from-top duration-200"
      >
        <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          <span>Connection Restored — Back online. Pending outbox records will sync automatically.</span>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Offline Mode Notification"
      className="bg-[hsl(38,92%,42%)] text-white text-xs font-semibold px-4 py-2 flex items-center justify-between shadow-xs sticky top-0 z-50 animate-in slide-in-from-top duration-200"
    >
      <div className="flex items-center gap-2 max-w-4xl mx-auto w-full">
        <svg className="w-4 h-4 flex-shrink-0 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 4.243a9 9 0 01-12.728 0m0 0l2.829-2.829m-2.829 2.829L3 21m2.828-12.536a5 5 0 017.072 0m0 0l-2.829 2.829" />
        </svg>
        <span>Offline Mode — Active. All entries are preserved securely in local device storage.</span>
      </div>
    </aside>
  );
}
