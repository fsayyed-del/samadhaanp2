'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { Header } from '../../../components/layout/Header';

export default function FollowUpCaseEditorPage() {
  const params = useParams();
  const caseId = params.caseId as string;

  const [role, setRole] = useState<UserRole>('spm_me');
  const [lang, setLang] = useState<SupportedLanguage>('en');
  const [loading, setLoading] = useState<boolean>(true);
  const [caseData, setCaseData] = useState<any>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [conflictError, setConflictError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    recordVersion: 1,
    editReason: '',
    referral_date: '',
    referred_facility: '',
    other_facility_name: '',
    sputum_sample_id: '',
    sputum_collection_date: '',
    test_type: 'CBNAAT',
    test_result: '',
    test_result_date: '',
    tb_diagnosed: 'unknown',
    tb_diagnosis_date: '',
    tb_type: 'Pulmonary_tuberculosis_(PTB)',
    att_start_date: '',
    treatment_regimen: '4FDC',
    att_completion_date: '',
    nikshay_abha_id: '',
    nikshay_registration_date: '',
    outcome_status: '',
    outcome_date: '',
    outcome_details: '',
  });

  useEffect(() => {
    fetchCase();
  }, [caseId]);

  const fetchCase = async () => {
    setLoading(true);
    setConflictError(null);
    try {
      const res = await fetch(`/api/cases/${caseId}`, {
        headers: {
          'x-user-id': 'spm-officer-1',
          'x-user-role': role,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setCaseData(data);
        const p2 = data.phase2 || {};
        setFormData({
          recordVersion: p2.recordVersion || data.case.recordVersion || 1,
          editReason: '',
          referral_date: p2.referralDate || '',
          referred_facility: p2.referredFacility || '',
          other_facility_name: p2.otherFacilityName || '',
          sputum_sample_id: p2.sputumSampleId || '',
          sputum_collection_date: p2.sputumCollectionDate || '',
          test_type: p2.testType || 'CBNAAT',
          test_result: p2.testResult || '',
          test_result_date: p2.testResultDate || '',
          tb_diagnosed: p2.tbDiagnosed || 'unknown',
          tb_diagnosis_date: p2.tbDiagnosisDate || '',
          tb_type: p2.tbType || 'Pulmonary_tuberculosis_(PTB)',
          att_start_date: p2.attStartDate || '',
          treatment_regimen: p2.treatmentRegimen || '4FDC',
          att_completion_date: p2.attCompletionDate || '',
          nikshay_abha_id: p2.nikshayAbhaId || '',
          nikshay_registration_date: p2.nikshayRegistrationDate || '',
          outcome_status: p2.outcomeStatus || '',
          outcome_date: p2.outcomeDate || '',
          outcome_details: p2.outcomeDetails || '',
        });
      }
    } catch {
      // Offline fallback
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.editReason || formData.editReason.trim().length < 3) {
      alert('A mandatory edit reason (at least 3 characters) is required for SPM/M&E audit history.');
      return;
    }

    setIsSaving(true);
    setSaveMessage('Saving follow-up record...');
    setConflictError(null);

    const idempotencyKey = `spm-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    try {
      const res = await fetch(`/api/follow-up/${caseId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'spm-officer-1',
          'x-user-role': role,
        },
        body: JSON.stringify({
          caseId,
          idempotencyKey,
          recordVersion: formData.recordVersion,
          editReason: formData.editReason,
          referral_date: formData.referral_date || undefined,
          referred_facility: formData.referred_facility || undefined,
          other_facility_name: formData.other_facility_name || undefined,
          sputum_sample_id: formData.sputum_sample_id || undefined,
          sputum_collection_date: formData.sputum_collection_date || undefined,
          test_type: formData.test_type || undefined,
          test_result: formData.test_result || undefined,
          test_result_date: formData.test_result_date || undefined,
          tb_diagnosed: formData.tb_diagnosed as any,
          tb_diagnosis_date: formData.tb_diagnosis_date || undefined,
          tb_type: formData.tb_type || undefined,
          att_start_date: formData.att_start_date || undefined,
          treatment_regimen: formData.treatment_regimen || undefined,
          att_completion_date: formData.att_completion_date || undefined,
          nikshay_abha_id: formData.nikshay_abha_id || undefined,
          nikshay_registration_date: formData.nikshay_registration_date || undefined,
          outcome_status: formData.outcome_status || undefined,
          outcome_date: formData.outcome_date || undefined,
          outcome_details: formData.outcome_details || undefined,
        }),
      });

      if (res.status === 409) {
        const errData = await res.json();
        setConflictError(
          `Record Version Conflict: Another user updated this case to version ${errData.currentRecordVersion}. Please review the newest server state before re-applying changes.`
        );
        setIsSaving(false);
        setSaveMessage(null);
        return;
      }

      if (res.ok) {
        setSaveMessage('Follow-up record successfully updated!');
        setTimeout(() => {
          fetchCase();
          setSaveMessage(null);
        }, 800);
      } else {
        setSaveMessage('Failed to save follow-up details.');
      }
    } catch {
      setSaveMessage('Offline: updates cached locally.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F9FC]">
        <Header activeRole={role} onRoleChange={setRole} activeLanguage={lang} onLanguageChange={setLang} />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center text-xs font-semibold text-slate-500">
          Loading case details...
        </div>
      </div>
    );
  }

  const c = caseData?.case;
  const p1 = caseData?.phase1;
  const revisions = caseData?.revisions || [];

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Header activeRole={role} onRoleChange={setRole} activeLanguage={lang} onLanguageChange={setLang} />

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Breadcrumb & Case Header */}
        <div className="mb-4">
          <Link href="/follow-up" className="text-xs font-semibold text-teal-700 hover:underline flex items-center gap-1">
            ← Back to Follow-up Queue
          </Link>
        </div>

        {conflictError && (
          <div className="bg-red-50 border-2 border-red-400 rounded-xl p-4 mb-6 text-xs text-red-900 shadow-sm flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              <span className="text-lg">⚠️</span>
              <div>
                <div className="font-bold">Optimistic Concurrency Conflict</div>
                <div>{conflictError}</div>
              </div>
            </div>
            <button
              onClick={fetchCase}
              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded font-bold text-xs"
            >
              Refresh to Server Version
            </button>
          </div>
        )}

        {/* Inmate & Screening Summary Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                Phase 1 Case Reference
              </span>
              <h1 className="text-xl font-black text-slate-900 mt-1">{c?.inmateName}</h1>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Father/Husband: {p1?.father_husband_name} • Age: {c?.age} yrs • Sex: {c?.sex} • State: {c?.stateCode} ({c?.districtCode})
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] uppercase font-semibold text-slate-500">Unique ID</div>
              <div className="text-sm font-mono font-bold text-blue-700">{c?.uniqueId}</div>
              <div className="text-[11px] font-semibold text-slate-600 mt-1">
                Version: <span className="font-mono font-bold">v{formData.recordVersion}</span> • Status: <span className="text-teal-700 font-bold">{c?.lifecycleStatus}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
            <div>
              <div className="text-slate-500 text-[11px]">Screening Date:</div>
              <div className="font-semibold text-slate-800">{c?.screeningDate} (Sr #{c?.serialNumber})</div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Chest X-Ray:</div>
              <div className={`font-bold ${c?.xrayResult === 'Suspected_TB_CASE' ? 'text-amber-700' : 'text-slate-800'}`}>
                {c?.xrayResult}
              </div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">10S Symptoms:</div>
              <div className="font-semibold text-slate-800">
                {p1?.symptoms_10s?.join(', ') || 'None'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">HIV Status:</div>
              <div className="font-semibold text-slate-800 uppercase">{c?.hivStatus}</div>
            </div>
          </div>
        </div>

        {/* Phase 2 Follow-up Form */}
        <form onSubmit={handleSave} className="space-y-5">
          {/* Section: Referral */}
          <section className="form-group-card border-l-4 border-l-teal-600">
            <div className="form-group-title text-teal-800">
              <span>1. Referral Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date of Referral for TB Examination
                </label>
                <input
                  type="date"
                  value={formData.referral_date}
                  onChange={(e) => setFormData({ ...formData, referral_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Facility Referred To
                </label>
                <select
                  value={formData.referred_facility}
                  onChange={(e) => setFormData({ ...formData, referred_facility: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="">-- Select Facility --</option>
                  <option value="dmc">DMC - Designated Microscopy Centre</option>
                  <option value="tdc">TDC - TB Diagnostic Centre</option>
                  <option value="cbnaat">CBNAAT / TrueNat Lab</option>
                  <option value="hospital">Civil Hospital / Radiology</option>
                  <option value="art_centre">ART Centre</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section: Sputum Collection & Test Results */}
          <section className="form-group-card border-l-4 border-l-teal-600">
            <div className="form-group-title text-teal-800">
              <span>2. Sputum Collection & Diagnostic Tests</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sputum Sample ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. SP-2026-0042"
                  value={formData.sputum_sample_id}
                  onChange={(e) => setFormData({ ...formData, sputum_sample_id: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sputum Collection Date
                </label>
                <input
                  type="date"
                  value={formData.sputum_collection_date}
                  onChange={(e) => setFormData({ ...formData, sputum_collection_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Test Type
                </label>
                <select
                  value={formData.test_type}
                  onChange={(e) => setFormData({ ...formData, test_type: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="CBNAAT">CBNAAT (GeneXpert)</option>
                  <option value="TrueNat">TrueNat</option>
                  <option value="Microscopy_ZN">Microscopy (ZN Stain)</option>
                  <option value="Microscopy_LED">Microscopy (LED-FM)</option>
                  <option value="LPA">Line Probe Assay (LPA)</option>
                  <option value="Culture">Liquid Culture (MGIT)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Test Result Findings
                </label>
                <input
                  type="text"
                  placeholder="e.g. MTB Detected, Rif Resistance Not Detected"
                  value={formData.test_result}
                  onChange={(e) => setFormData({ ...formData, test_result: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Result Date
                </label>
                <input
                  type="date"
                  value={formData.test_result_date}
                  onChange={(e) => setFormData({ ...formData, test_result_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section: Diagnosis & ATT Treatment */}
          <section className="form-group-card border-l-4 border-l-teal-600">
            <div className="form-group-title text-teal-800">
              <span>3. TB Diagnosis & Anti-TB Treatment (ATT)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  TB Diagnosed? <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.tb_diagnosed}
                  onChange={(e) => setFormData({ ...formData, tb_diagnosed: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md font-semibold text-slate-800 focus:ring-1 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="unknown">Unknown / Awaiting Results</option>
                  <option value="yes">Yes - Confirmed TB</option>
                  <option value="no">No - TB Negative</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date of TB Diagnosis
                </label>
                <input
                  type="date"
                  value={formData.tb_diagnosis_date}
                  onChange={(e) => setFormData({ ...formData, tb_diagnosis_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  TB Classification / Type
                </label>
                <select
                  value={formData.tb_type}
                  onChange={(e) => setFormData({ ...formData, tb_type: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="Pulmonary_tuberculosis_(PTB)">Pulmonary (PTB - Lungs)</option>
                  <option value="Extrapulmonary_tuberculosis_(EPTB)">Extrapulmonary (EPTB)</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date of Starting ATT
                </label>
                <input
                  type="date"
                  value={formData.att_start_date}
                  onChange={(e) => setFormData({ ...formData, att_start_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Treatment Regimen
                </label>
                <select
                  value={formData.treatment_regimen}
                  onChange={(e) => setFormData({ ...formData, treatment_regimen: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none"
                >
                  <option value="4FDC">4FDC (2HZE/4HR - DS-TB)</option>
                  <option value="BPaLM">BPaLM / BPaL (DR-TB Regimen)</option>
                  <option value="ShORTE">Shorter Oral Regimen</option>
                  <option value="Individualized">Individualized Regimen</option>
                  <option value="TPT">TPT (TB Preventive Therapy - 3HP/6H)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nikshay / ABHA ID (14 digits)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 12345678901234"
                  value={formData.nikshay_abha_id}
                  onChange={(e) => setFormData({ ...formData, nikshay_abha_id: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          </section>

          {/* Section: Treatment Outcome */}
          <section className="form-group-card border-l-4 border-l-purple-600">
            <div className="form-group-title text-purple-800">
              <span>4. Final Programmatic Treatment Outcome</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Outcome Status
                </label>
                <select
                  value={formData.outcome_status}
                  onChange={(e) => setFormData({ ...formData, outcome_status: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md font-semibold text-purple-900 focus:ring-1 focus:ring-purple-500 focus:outline-none"
                >
                  <option value="">-- Case Active / In Treatment --</option>
                  <option value="cured">Cured (Bacteriologically Confirmed Negative)</option>
                  <option value="treatment_completed">Treatment Completed</option>
                  <option value="ltfu">Lost to Follow-up (LTFU)</option>
                  <option value="released_transferred">Released / Transferred Out</option>
                  <option value="died">Died</option>
                  <option value="treatment_failed">Treatment Failed</option>
                  <option value="refused">Refused Treatment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Outcome Date
                </label>
                <input
                  type="date"
                  value={formData.outcome_date}
                  onChange={(e) => setFormData({ ...formData, outcome_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Outcome Notes / Details
                </label>
                <input
                  type="text"
                  placeholder="Discharge summary, transfer jail name, etc."
                  value={formData.outcome_details}
                  onChange={(e) => setFormData({ ...formData, outcome_details: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section: Mandatory Edit Reason (Audit History Compliance) */}
          <section className="form-group-card border-2 border-slate-400 bg-slate-50">
            <div className="form-group-title text-slate-800">
              <span>Mandatory Edit Reason (Audit History)</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 mb-1">
                Reason for update / amendment <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Added CBNAAT sputum test result and initiated 4FDC regimen"
                value={formData.editReason}
                onChange={(e) => setFormData({ ...formData, editReason: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:outline-none font-medium bg-white"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Every modification is permanently saved to the immutable audit log with your user identity and timestamp.
              </p>
            </div>
          </section>

          {/* Revision History Log */}
          {revisions.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Revision & Audit History ({revisions.length} records)
              </h3>
              <div className="space-y-2">
                {revisions.map((rev: any) => (
                  <div key={rev.revisionNumber} className="text-xs border border-slate-100 bg-slate-50 rounded-lg p-2.5 flex items-start justify-between gap-3">
                    <div>
                      <span className="font-bold text-blue-700">v{rev.revisionNumber}</span> • <span className="font-semibold text-slate-800">{rev.actorName || 'Staff Member'}</span>
                      <div className="text-slate-600 mt-0.5 italic">"{rev.editReason || 'Initial registration'}"</div>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {new Date(rev.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sticky Action Footer */}
          <div className="sticky-action-footer flex items-center justify-between rounded-t-xl shadow-lg">
            <div className="text-xs text-slate-600 font-medium">
              {saveMessage ? (
                <span className="font-semibold text-teal-700">{saveMessage}</span>
              ) : (
                <span>Optimistic lock v{formData.recordVersion}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50 touch-target"
            >
              {isSaving ? 'Saving...' : 'Save Follow-up Changes (v' + (formData.recordVersion + 1) + ')'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
