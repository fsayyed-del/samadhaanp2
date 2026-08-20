'use client';

import * as React from 'react';
import { Card, Button } from '@aff/ui';
import { db } from '../../lib/db/database';
import { checkApiReachability } from '../../lib/sync/reachability';

export default function SettingsPage() {
  const [draftCount, setDraftCount] = React.useState<number>(0);
  const [queueCount, setQueueCount] = React.useState<number>(0);
  const [eventCount, setEventCount] = React.useState<number>(0);
  const [isWiping, setIsWiping] = React.useState<boolean>(false);
  const [wipeSuccess, setWipeSuccess] = React.useState<boolean>(false);
  const [reachabilityStatus, setReachabilityStatus] = React.useState<string>('Not checked');

  const refreshCounts = React.useCallback(async () => {
    try {
      const [d, q, e] = await Promise.all([
        db.drafts.count(),
        db.submissionQueue.count(),
        db.syncEvents.count(),
      ]);
      setDraftCount(d);
      setQueueCount(q);
      setEventCount(e);
    } catch (err) {
      console.error('[Settings] Error reading counts:', err);
    }
  }, []);

  React.useEffect(() => {
    refreshCounts();
  }, [refreshCounts]);

  const handleTestReachability = async () => {
    setReachabilityStatus('Testing connection...');
    const res = await checkApiReachability();
    if (res.isReachable) {
      setReachabilityStatus(`Connected (Server Time: ${res.serverTime || 'OK'})`);
    } else {
      setReachabilityStatus(`Unreachable (${res.error || 'Offline'})`);
    }
  };

  const handleWipeData = async () => {
    const confirmed = window.confirm(
      'WARNING: This will remove all local drafts and submission logs from this device. Submissions already synced with the server will not be affected. Continue?',
    );
    if (!confirmed) return;

    setIsWiping(true);
    try {
      await Promise.all([
        db.drafts.clear(),
        db.submissionQueue.clear(),
        db.syncEvents.clear(),
      ]);
      setWipeSuccess(true);
      await refreshCounts();
      setTimeout(() => setWipeSuccess(false), 4000);
    } catch (err) {
      console.error('[Settings] Error wiping data:', err);
      alert('Failed to clear device data.');
    } finally {
      setIsWiping(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <Card className="p-6 bg-white border border-[hsl(215,18%,82%)] shadow-sm space-y-6">
        <div className="border-b border-[hsl(215,18%,90%)] pb-4">
          <h2 className="text-lg font-bold text-[hsl(220,15%,15%)]">Application & Device Settings</h2>
          <p className="text-xs text-[hsl(215,12%,40%)] mt-0.5">
            Alliance Field Forms • Offline-First ART Centre Survey Platform v1.0.0
          </p>
        </div>

        {/* Device Cache & Storage Details */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[hsl(220,15%,20%)]">Local IndexedDB Storage</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)]">
              <span className="text-[11px] font-semibold text-[hsl(215,12%,45%)] block">
                Saved Drafts
              </span>
              <span className="text-lg font-bold text-[hsl(220,15%,15%)] tabular-nums">
                {draftCount}
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)]">
              <span className="text-[11px] font-semibold text-[hsl(215,12%,45%)] block">
                Outbox Records
              </span>
              <span className="text-lg font-bold text-[hsl(220,15%,15%)] tabular-nums">
                {queueCount}
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)]">
              <span className="text-[11px] font-semibold text-[hsl(215,12%,45%)] block">
                Sync Event Logs
              </span>
              <span className="text-lg font-bold text-[hsl(220,15%,15%)] tabular-nums">
                {eventCount}
              </span>
            </div>
          </div>
        </div>

        {/* Server Reachability Tool */}
        <div className="p-4 rounded-xl border border-[hsl(215,18%,88%)] bg-[hsl(215,20%,99%)] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-[hsl(220,15%,20%)]">Backend Reachability Check</h4>
              <p className="text-[11px] text-[hsl(215,12%,45%)] mt-0.5">
                Tests actual HTTPS connectivity against GET /v1/sync/health
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={handleTestReachability} className="text-xs h-8">
              Test Connection
            </Button>
          </div>
          <div className="text-xs font-medium text-[hsl(220,15%,30%)] bg-white p-2.5 rounded border border-[hsl(215,18%,88%)]">
            Status: {reachabilityStatus}
          </div>
        </div>

        {/* Security & Data Retention / Removal */}
        <div className="pt-4 border-t border-[hsl(215,18%,90%)] space-y-3">
          <div>
            <h3 className="text-sm font-bold text-[hsl(0,72%,48%)]">Device Security & Data Removal</h3>
            <p className="text-xs text-[hsl(215,12%,45%)] mt-0.5">
              Permanently clear confidential local survey drafts and local logs from this device.
            </p>
          </div>

          {wipeSuccess && (
            <div className="p-3 rounded-lg bg-[hsl(145,60%,94%)] text-[hsl(145,65%,25%)] text-xs font-semibold">
              Local device storage successfully cleared.
            </div>
          )}

          <Button
            variant="destructive"
            size="sm"
            onClick={handleWipeData}
            disabled={isWiping}
            className="text-xs h-9 font-semibold"
          >
            {isWiping ? 'Clearing Storage...' : 'Remove All Local Data from This Device'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
