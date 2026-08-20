'use client';

import * as React from 'react';
import { checkApiReachability } from '../lib/sync/reachability';

export function OfflineBanner() {
  const [isOnline, setIsOnline] = React.useState<boolean>(true);
  const [isReachable, setIsReachable] = React.useState<boolean>(true);

  React.useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      checkApiReachability().then((r) => setIsReachable(r.isReachable));
    };

    const handleOffline = () => {
      setIsOnline(false);
      setIsReachable(false);
    };

    if (typeof window !== 'undefined') {
      setIsOnline(navigator.onLine);
      checkApiReachability().then((r) => setIsReachable(r.isReachable));

      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      const interval = setInterval(() => {
        checkApiReachability().then((r) => setIsReachable(r.isReachable));
      }, 15000);

      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        clearInterval(interval);
      };
    }
  }, []);

  if (isOnline && isReachable) return null;

  return (
    <aside
      aria-label="Offline Mode Notification"
      className="bg-[hsl(38,92%,45%)] text-white text-xs font-semibold px-4 py-2 flex items-center justify-between shadow-xs sticky top-0 z-50 animate-in slide-in-from-top-2 duration-200"
    >
      <div className="flex items-center gap-2 max-w-2xl mx-auto w-full">
        <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 4.243a9 9 0 01-12.728 0m0 0l2.829-2.829m-2.829 2.829L3 21m2.828-12.536a5 5 0 017.072 0m0 0l-2.829 2.829" />
        </svg>
        <span>
          {!isOnline
            ? 'Offline Mode — All answers are being saved locally on this device.'
            : 'Connecting to server... Your responses remain safely stored locally.'}
        </span>
      </div>
    </aside>
  );
}
