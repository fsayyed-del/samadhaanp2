'use client';

import * as React from 'react';
import { Card, Button } from '@aff/ui';
import { db } from '../../lib/db/database';
import { checkApiReachability, getApiBaseUrl } from '../../lib/sync/reachability';

export default function SettingsPage() {
  const [draftCount, setDraftCount] = React.useState<number>(0);
  const [queueCount, setQueueCount] = React.useState<number>(0);
  const [eventCount, setEventCount] = React.useState<number>(0);
  const [isWiping, setIsWiping] = React.useState<boolean>(false);
  const [wipeSuccess, setWipeSuccess] = React.useState<boolean>(false);
  const [reachabilityStatus, setReachabilityStatus] = React.useState<string>('Not checked');
  const [isTesting, setIsTesting] = React.useState<boolean>(false);

  const [apiEndpoint, setApiEndpoint] = React.useState<string>('');
  const [saveSuccess, setSaveSuccess] = React.useState<boolean>(false);

  React.useEffect(() => {
    setApiEndpoint(getApiBaseUrl());
  }, []);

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

  const handleSaveEndpoint = async () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('aff_api_endpoint', apiEndpoint.trim());
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      handleTestReachability();
    }
  };

  const handleResetEndpoint = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('aff_api_endpoint');
      setApiEndpoint('');
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      handleTestReachability();
    }
  };

  const handleTestReachability = async () => {
    setIsTesting(true);
    setReachabilityStatus('Testing connection...');
    const res = await checkApiReachability();
    setIsTesting(false);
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
            Alliance India • ART Centre Mental Health Assessment Platform
          </p>
        </div>

        {/* Backend API Server Endpoint Configuration */}
        <div className="p-4 rounded-xl border border-[hsl(210,80%,85%)] bg-[hsl(210,80%,99%)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold text-[hsl(220,15%,20%)]">Backend API Server Endpoint</h4>
              <p className="text-[11px] text-[hsl(215,12%,45%)] mt-0.5">
                Target server for online synchronization and reporting
              </p>
            </div>
            {saveSuccess && (
              <span className="text-[11px] font-bold text-[hsl(145,65%,35%)] bg-[hsl(145,60%,92%)] px-2 py-0.5 rounded">
                Saved!
              </span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="text"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                placeholder="https://tb-engine.allianceindia.org"
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-[hsl(215,18%,82%)] bg-white text-[hsl(220,15%,20%)] font-mono focus:outline-hidden focus:border-[hsl(210,80%,45%)]"
              />
              <Button size="sm" onClick={handleSaveEndpoint} className="text-xs h-8 whitespace-nowrap">
                Save & Connect
              </Button>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <button
                type="button"
                onClick={handleResetEndpoint}
                className="text-[10px] font-bold px-2 py-0.5 rounded bg-[hsl(145,60%,92%)] hover:bg-[hsl(145,60%,85%)] text-[hsl(145,65%,25%)] transition-colors"
              >
                Reset to Default (Built-in Serverless API)
              </button>
              <span className="text-[10px] text-[hsl(215,12%,50%)] font-medium ml-1">External Presets:</span>
              <button
                type="button"
                onClick={() => {
                  setApiEndpoint('https://tb-engine.allianceindia.org');
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('aff_api_endpoint', 'https://tb-engine.allianceindia.org');
                    handleTestReachability();
                  }
                }}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[hsl(215,18%,92%)] hover:bg-[hsl(210,80%,92%)] text-[hsl(220,15%,30%)] transition-colors"
              >
                tb-engine.allianceindia.org
              </button>
              <button
                type="button"
                onClick={() => {
                  setApiEndpoint('https://medical-transmitter.duckdns.org');
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('aff_api_endpoint', 'https://medical-transmitter.duckdns.org');
                    handleTestReachability();
                  }
                }}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[hsl(215,18%,92%)] hover:bg-[hsl(210,80%,92%)] text-[hsl(220,15%,30%)] transition-colors"
              >
                medical-transmitter.duckdns.org
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[hsl(210,80%,90%)]">
            <span className="text-xs font-medium text-[hsl(220,15%,35%)]">
              API Status: <span className="font-bold">{reachabilityStatus}</span>
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={handleTestReachability}
              disabled={isTesting}
              className="text-xs h-7"
            >
              {isTesting ? 'Pinging...' : 'Ping Test'}
            </Button>
          </div>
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
