'use client';

import * as React from 'react';
import { ClientSyncEngine } from '../../lib/sync/sync-engine';
import { checkApiReachability } from '../../lib/sync/reachability';

export function AutoSyncProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    let isRunning = false;

    const triggerAutoSync = async (reason: string) => {
      if (isRunning || typeof navigator === 'undefined' || !navigator.onLine) {
        return;
      }

      isRunning = true;
      try {
        const reachability = await checkApiReachability();
        if (!reachability.isReachable) {
          return;
        }

        const result = await ClientSyncEngine.processQueue();
        if (result.synced > 0) {
          console.log(`[AutoSync] Synced ${result.synced} items (Trigger: ${reason})`);
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('aff:sync_completed', { detail: result }));
          }
        }
      } catch (err) {
        console.warn('[AutoSync] Background auto-sync cycle caught error:', err);
      } finally {
        isRunning = false;
      }
    };

    // 1. Trigger immediately on app startup
    triggerAutoSync('app_mount');

    // 2. Trigger on network transition: offline -> online
    const handleOnline = () => {
      console.log('[AutoSync] Network restored to ONLINE. Triggering immediate auto-sync.');
      triggerAutoSync('network_online');
    };
    window.addEventListener('online', handleOnline);

    // 3. Trigger on app visibility change (user reopens browser or switches back to tab)
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        triggerAutoSync('tab_visible');
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // 4. Trigger on custom event when a new draft/survey is queued
    const handleQueueEvent = () => {
      triggerAutoSync('submission_queued');
    };
    window.addEventListener('aff:submission_queued', handleQueueEvent);

    // 5. Periodic 15-second background heartbeat pulse
    const intervalId = setInterval(() => {
      triggerAutoSync('periodic_heartbeat');
    }, 15000);

    return () => {
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('aff:submission_queued', handleQueueEvent);
      clearInterval(intervalId);
    };
  }, []);

  return <>{children}</>;
}
