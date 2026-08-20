'use client';

import * as React from 'react';
import { useAuth } from '../../../lib/auth/auth-context';
import { Button } from '@aff/ui';
import Link from 'next/link';

export default function DevRoleSwitchPage() {
  const { user, setDevRole } = useAuth();
  const currentRole = user?.roles[0] || 'enumerator';

  return (
    <div className="max-w-md mx-auto py-8 space-y-6">
      <div className="p-6 rounded-2xl border border-[hsl(215,18%,85%)] bg-white shadow-sm space-y-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[hsl(38,90%,35%)] bg-[hsl(38,90%,92%)] px-2 py-0.5 rounded">
            Internal Dev Tool
          </span>
          <h1 className="text-xl font-bold text-[hsl(220,15%,15%)]">RBAC Role Switcher</h1>
          <p className="text-xs text-[hsl(215,12%,40%)]">
            Simulate different Entra ID security roles to test permissions and editing access control.
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <label className="text-xs font-semibold text-[hsl(220,15%,25%)] block">
            Select Active Role:
          </label>
          <div className="grid grid-cols-1 gap-2">
            {[
              { role: 'enumerator', label: 'Enumerator (Can edit own submissions only)' },
              { role: 'supervisor', label: 'Supervisor (Can edit any facility submission)' },
              { role: 'administrator', label: 'Administrator (Full edit and export control)' },
              { role: 'reporting_viewer', label: 'Reporting Viewer (Read-only access)' },
            ].map(({ role, label }) => (
              <button
                key={role}
                type="button"
                onClick={() => setDevRole(role as any)}
                className={`p-3 text-left rounded-xl border text-xs font-medium transition-all ${
                  currentRole === role
                    ? 'border-[hsl(210,80%,45%)] bg-[hsl(210,80%,97%)] text-[hsl(210,80%,30%)] ring-2 ring-[hsl(210,80%,45%)]/20 font-bold'
                    : 'border-[hsl(215,18%,88%)] bg-white hover:bg-[hsl(215,20%,97%)] text-[hsl(220,15%,30%)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[hsl(215,18%,90%)] flex items-center justify-between">
          <span className="text-xs font-mono text-[hsl(215,12%,50%)]">
            Active: <strong className="text-[hsl(210,80%,40%)]">{currentRole}</strong>
          </span>
          <Link href="/sync">
            <Button size="sm" variant="outline">
              Back to Sync Centre
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
