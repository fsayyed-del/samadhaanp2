'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export function CaseDetailDrawer({
  caseId,
  isOpen,
  onClose,
}: {
  caseId: string | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [caseData, setCaseData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !caseId) {
      setCaseData(null);
      setError(null);
      return;
    }

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/cases/${caseId}`);
        if (!res.ok) {
          throw new Error(`Failed to load case (HTTP ${res.status})`);
        }
        const data = await res.json();
        setCaseData(data);
      } catch (err: any) {
        setError(err.message || 'Error loading case details');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [isOpen, caseId]);

  if (!isOpen) return null;

  const c = caseData?.case;
  const p1 = caseData?.phase1;
  const p2 = caseData?.phase2;
  const revisions = caseData?.revisions || [];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Drawer Panel */}
      <div className="relative z-10 w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col overflow-hidden animate-slide-left">
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                Case Detail
              </span>
              <span className="font-mono text-xs font-bold text-blue-700">
                {c?.uniqueId || 'Loading...'}
              </span>
            </div>
            <h2 className="text-lg font-black text-slate-900 mt-1">
              {c?.inmateName || 'Inmate Record'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {caseId && (
              <Link
                href={`/follow-up/${caseId}`}
                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors"
              >
                Open Full Workspace →
              </Link>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center font-bold text-sm"
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="py-20 text-center text-xs font-semibold text-slate-500">
              <div className="inline-block w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-2" />
              <div>Loading complete clinical record...</div>
            </div>
          ) : error ? (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
              <div className="font-bold mb-1">Error Loading Case</div>
              <div>{error}</div>
            </div>
          ) : c ? (
            <>
              {/* Section 1: Demographics & Registration */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  1. Demographics & Registration
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">Inmate Type:</span>
                    <div className="font-semibold text-slate-800 capitalize">
                      {p1?.inmate_type || 'N/A'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Father/Husband Name:</span>
                    <div className="font-semibold text-slate-800">
                      {p1?.father_husband_name || 'N/A'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Age & Sex:</span>
                    <div className="font-semibold text-slate-800">
                      {c.age} yrs • {c.sex}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Screening Location:</span>
                    <div className="font-semibold text-slate-800 uppercase">
                      {c.stateCode} ({c.districtCode})
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Screening Date:</span>
                    <div className="font-semibold text-slate-800">
                      {c.screeningDate} (Sr #{c.serialNumber})
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Staff / Volunteer:</span>
                    <div className="font-semibold text-slate-800">{p1?.staff_name || 'N/A'}</div>
                  </div>
                </div>
              </div>

              {/* Section 2: TB Symptoms & X-Ray */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  2. Screening Findings (Phase 1)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">Chest X-Ray Result:</span>
                    <div className="mt-0.5">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded text-xs font-bold ${
                          c.xrayResult === 'Suspected_TB_CASE'
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {c.xrayResult}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Past History of TB:</span>
                    <div className="font-semibold text-slate-800 uppercase">
                      {p1?.tb_past_history || 'no'}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-500">10S Symptoms Reported:</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {p1?.symptoms_10s?.map((sym: string) => (
                        <span
                          key={sym}
                          className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                            sym === 'No_Symptomps'
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-red-100 text-red-800 border border-red-200'
                          }`}
                        >
                          {sym.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">HIV Status:</span>
                    <div className="font-semibold text-slate-800 uppercase">{c.hivStatus}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Follow-up Required:</span>
                    <div className="font-bold text-slate-800">
                      {c.followupRequired ? 'YES (Phase 2 Active)' : 'NO (Screened Only)'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Phase 2 Clinical Status */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-bold text-teal-800 uppercase tracking-wider">
                  3. Clinical Follow-up (Phase 2)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">Sputum Sample ID:</span>
                    <div className="font-mono font-bold text-slate-800">
                      {p2?.sputumSampleId || 'Pending Sample'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Collection Date:</span>
                    <div className="font-semibold text-slate-800">
                      {p2?.sputumCollectionDate || 'Not Collected'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Diagnostic Test & Result:</span>
                    <div className="font-semibold text-slate-800">
                      {p2?.testType || 'CBNAAT'} • {p2?.testResult || 'Result Pending'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">TB Diagnosis:</span>
                    <div className="font-bold text-slate-800">
                      {p2?.tbDiagnosed === 'yes'
                        ? 'Confirmed TB Positive'
                        : p2?.tbDiagnosed === 'no'
                        ? 'TB Negative'
                        : 'Awaiting Results'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">ATT Regimen & Start:</span>
                    <div className="font-semibold text-slate-800">
                      {p2?.attStartDate ? `Started: ${p2.attStartDate} (${p2.treatmentRegimen || '4FDC'})` : 'ATT Not Started'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-500">Outcome:</span>
                    <div className="font-bold text-purple-700 capitalize">
                      {p2?.outcomeStatus || 'Active in Care'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Audit & Revision Trail */}
              {revisions.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    4. Immutable Audit Trail ({revisions.length} Revisions)
                  </h3>
                  <div className="space-y-2">
                    {revisions.map((rev: any) => (
                      <div
                        key={rev.revisionNumber}
                        className="bg-white border border-slate-200 rounded-lg p-2.5 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-blue-700">v{rev.revisionNumber}</span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(rev.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-slate-800 font-medium mt-0.5">
                          {rev.actorName || 'Officer'}
                        </div>
                        <div className="text-slate-500 italic mt-0.5">"{rev.editReason}"</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
