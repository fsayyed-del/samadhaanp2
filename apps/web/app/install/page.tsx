'use client';

import * as React from 'react';
import Link from 'next/link';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export default function InstallPage() {
  const [deferredPrompt, setDeferredPrompt] = React.useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = React.useState(false);
  const [isIOS, setIsIOS] = React.useState(false);
  const [isStandalone, setIsStandalone] = React.useState(false);
  const [installStatus, setInstallStatus] = React.useState<'idle' | 'prompted' | 'accepted' | 'dismissed'>('idle');

  React.useEffect(() => {
    // Check if already in standalone mode
    if (typeof window !== 'undefined') {
      const isStandaloneMode =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true;
      setIsStandalone(isStandaloneMode);
      setIsInstalled(isStandaloneMode);

      // Detect iOS Safari
      const ua = window.navigator.userAgent.toLowerCase();
      const isIPhoneOrIPad = /iphone|ipad|ipod/.test(ua);
      setIsIOS(isIPhoneOrIPad);
    }

    // Capture beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    // Capture appinstalled event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallStatus('accepted');
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      setInstallStatus('prompted');
      await deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setInstallStatus('accepted');
        setIsInstalled(true);
      } else {
        setInstallStatus('dismissed');
      }
      setDeferredPrompt(null);
    }
  };

  return (
    <main className="min-h-screen bg-[hsl(215,25%,98%)] text-[hsl(220,15%,15%)] py-8 px-4 sm:px-6">
      <div className="max-w-xl mx-auto space-y-6">
        {/* Header Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[hsl(215,18%,86%)] shadow-sm text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[hsl(210,80%,45%)] to-[hsl(210,90%,35%)] text-white shadow-md mx-auto">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="inline-block px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[hsl(210,80%,45%)] bg-[hsl(210,80%,95%)] rounded-full">
              PWA Application
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[hsl(220,15%,12%)] tracking-tight">
              Install Mental Health Care Assessment
            </h1>
            <p className="text-sm text-[hsl(215,12%,40%)] max-w-md mx-auto leading-relaxed">
              Mental Health Care for PLHIV - Need Assessment. Works 100% offline with automatic cloud synchronization.
            </p>
          </div>

          {/* Primary Actions */}
          <div className="pt-3 space-y-3">
            {isInstalled || isStandalone ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Application is already installed on your device!</span>
              </div>
            ) : deferredPrompt ? (
              <button
                type="button"
                onClick={handleInstallClick}
                className="w-full min-h-[48px] px-6 py-3.5 rounded-xl bg-[hsl(38,92%,50%)] hover:bg-[hsl(38,92%,45%)] active:scale-[0.98] text-[hsl(220,15%,12%)] font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Install Application Now</span>
              </button>
            ) : null}

            {installStatus === 'dismissed' && (
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 p-2.5 rounded-lg text-center">
                Installation was cancelled. You can tap Install again or use the browser menu (⋮) to install.
              </p>
            )}

            <Link
              href="/"
              className="w-full min-h-[48px] px-6 py-3.5 rounded-xl bg-[hsl(175,77%,26%)] hover:bg-[hsl(175,77%,22%)] active:scale-[0.98] text-white font-bold text-base shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>Open Application Directly</span>
            </Link>
          </div>
        </div>

        {/* Installation Instructions by Device */}
        <div className="p-6 rounded-2xl bg-white border border-[hsl(215,18%,86%)] shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[hsl(220,15%,15%)] flex items-center gap-2">
            <svg className="w-5 h-5 text-[hsl(210,80%,45%)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Device Installation Instructions</span>
          </h2>

          <div className="space-y-3 text-sm text-[hsl(215,12%,35%)]">
            {/* Android / Chrome */}
            <div className={`p-3.5 rounded-xl border space-y-1 ${!isIOS ? 'bg-[hsl(210,80%,98%)] border-[hsl(210,80%,85%)]' : 'bg-[hsl(215,20%,97%)] border-[hsl(215,18%,88%)]'}`}>
              <p className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
                <span>📱 Android (Google Chrome / Edge)</span>
                {!isIOS && <span className="ml-auto text-xs px-2 py-0.5 rounded bg-[hsl(210,80%,90%)] text-[hsl(210,80%,35%)] font-semibold">Your Device</span>}
              </p>
              <ol className="list-decimal list-inside text-xs sm:text-sm space-y-1 pt-1 text-[hsl(215,12%,35%)]">
                <li>Tap the <strong>Install Application</strong> button above, OR</li>
                <li>Tap the browser menu (<strong>⋮</strong> in top-right) and select <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
              </ol>
            </div>

            {/* iPhone / iPad */}
            <div className={`p-3.5 rounded-xl border space-y-1 ${isIOS ? 'bg-[hsl(210,80%,98%)] border-[hsl(210,80%,85%)]' : 'bg-[hsl(215,20%,97%)] border-[hsl(215,18%,88%)]'}`}>
              <p className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
                <span>🍏 iPhone & iPad (Apple Safari)</span>
                {isIOS && <span className="ml-auto text-xs px-2 py-0.5 rounded bg-[hsl(210,80%,90%)] text-[hsl(210,80%,35%)] font-semibold">Your Device</span>}
              </p>
              <ol className="list-decimal list-inside text-xs sm:text-sm space-y-1 pt-1 text-[hsl(215,12%,35%)]">
                <li>Open this page in <strong>Safari</strong>.</li>
                <li>Tap the <strong>Share</strong> button (box with upward arrow <span className="font-mono text-base">⎋</span> at bottom).</li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong> (<span className="font-bold">+</span>).</li>
                <li>Tap <strong>Add</strong> in the top right corner.</li>
              </ol>
            </div>

            {/* Desktop Chrome / Edge */}
            <div className="p-3.5 rounded-xl bg-[hsl(215,20%,97%)] border border-[hsl(215,18%,88%)] space-y-1">
              <p className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
                <span>💻 Desktop (Chrome / Microsoft Edge)</span>
              </p>
              <ol className="list-decimal list-inside text-xs sm:text-sm space-y-1 pt-1 text-[hsl(215,12%,35%)]">
                <li>Click the <strong>Install</strong> icon in the right side of the address bar, OR</li>
                <li>Click browser menu (<strong>⋮</strong> or <strong>⋯</strong>) ➔ <strong>Save and share</strong> ➔ <strong>Install Alliance Field Forms</strong>.</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Feature Benefits Banner */}
        <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-white border border-[hsl(215,18%,88%)] space-y-1">
            <div className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
              <span>⚡ Offline First</span>
            </div>
            <p className="text-xs text-[hsl(215,12%,45%)] leading-relaxed">
              Complete surveys in facilities with zero internet.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[hsl(215,18%,88%)] space-y-1">
            <div className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
              <span>💾 Autosave</span>
            </div>
            <p className="text-xs text-[hsl(215,12%,45%)] leading-relaxed">
              Never lose responses. Progress saves automatically.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[hsl(215,18%,88%)] space-y-1">
            <div className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
              <span>🔄 Auto Sync</span>
            </div>
            <p className="text-xs text-[hsl(215,12%,45%)] leading-relaxed">
              Uploads straight to the Google Sheet when online.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-[hsl(215,18%,88%)] space-y-1">
            <div className="font-bold text-[hsl(220,15%,20%)] flex items-center gap-1.5">
              <span>🔒 Encrypted</span>
            </div>
            <p className="text-xs text-[hsl(215,12%,45%)] leading-relaxed">
              Enterprise encryption and audit trail compliance.
            </p>
          </div>
        </div>

        {/* Assessment Platform Footer */}
        <div className="text-center pt-2 text-xs text-[hsl(215,12%,50%)] space-y-1">
          <p className="font-semibold text-[hsl(220,15%,35%)]">Mental Health Care for PLHIV - Need Assessment</p>
          <p>National ART Centre Survey Platform</p>
        </div>
      </div>
    </main>
  );
}
