'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  TBScreeningSurveyV12,
  TB_CHOICE_LISTS,
  calculateUniqueId,
  type SupportedLanguage,
} from '@aff/form-schema';
import { Header } from '../../../components/layout/Header';
import { db } from '../../../lib/db/database';

function ScreeningFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('edit');

  const [lang, setLang] = useState<SupportedLanguage>('en');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [existingRecord, setExistingRecord] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    consent_obtained: 'yes',
    Serial_Number: 1,
    staff_name: 'Prison Coordinator',
    screening_state: 'gujarat',
    screening_district: 'ahmedabad',
    screening_district_other: '',
    facility_code: 'CJ',
    facility_type: 'prison',
    screening_date: new Date().toISOString().split('T')[0],
    
    inmate_name: '',
    inmate_type: 'under_trial',
    inmate_type_other: '',
    father_husband_name: '',
    date_of_birth: '',
    age: 32,
    sex: 'male',
    contact_number: '',
    contact_skip_reason: '',
    
    address_block_house: '',
    address_street: '',
    address_city: 'Ahmedabad',
    address_country: 'india',
    address_state: 'gujarat',
    address_district: 'ahmedabad',
    address_district_other: '',
    address_state_foreign: '',
    address_district_foreign: '',
    address_pin_code: '',
    
    xray_result: 'NORMAL',
    symptoms_10s: ['No_Symptomps'],
    tb_past_history: 'no',
    
    hiv_status: 'negative',
    art_status_at_referral: '',
    art_number: '',
    remarks: '',
  });

  // Load existing record for editing if edit query param is present
  useEffect(() => {
    if (!editId) return;

    const loadEditRecord = async () => {
      try {
        let p: any = null;
        const item =
          (await db.submissionQueue.get(editId)) ||
          (await db.submissionQueue.where('submissionId').equals(editId).first());

        if (item && item.payload) {
          p = item.payload as any;
          setExistingRecord(item);
        } else {
          // Attempt fetching directly from server database
          const res = await fetch(`/api/cases/${editId}`);
          if (res.ok) {
            const data = await res.json();
            p = data.phase1;
            setExistingRecord({
              localId: editId,
              submissionId: editId,
              revisionNumber: data.case?.recordVersion || 1,
            });
          }
        }

        if (p) {
          setIsEditing(true);
          setFormData((prev) => ({
            ...prev,
            consent_obtained: p.consent_obtained || 'yes',
            Serial_Number: p.Serial_Number || 1,
            staff_name: p.staff_name || 'Prison Coordinator',
            screening_state: p.screening_state || 'gujarat',
            screening_district: p.screening_district || 'ahmedabad',
            screening_district_other: p.screening_district_other || '',
            facility_code: p.facility_code || 'CJ',
            facility_type: p.facility_type || 'prison',
            screening_date: p.screening_date || new Date().toISOString().split('T')[0],
            
            inmate_name: p.inmate_name || '',
            inmate_type: p.inmate_type || 'under_trial',
            inmate_type_other: p.inmate_type_other || '',
            father_husband_name: p.father_husband_name || '',
            date_of_birth: p.date_of_birth || '',
            age: p.age !== undefined ? Number(p.age) : 32,
            sex: p.sex || 'male',
            contact_number: p.contact_number || '',
            contact_skip_reason: p.contact_skip_reason || '',
            
            address_block_house: p.address_block_house || '',
            address_street: p.address_street || '',
            address_city: p.address_city || 'Ahmedabad',
            address_country: p.address_country || 'india',
            address_state: p.address_state || 'gujarat',
            address_district: p.address_district || 'ahmedabad',
            address_district_other: p.address_district_other || '',
            address_state_foreign: p.address_state_foreign || '',
            address_district_foreign: p.address_district_foreign || '',
            address_pin_code: p.address_pin_code || '',
            
            xray_result: p.xray_result || 'NORMAL',
            symptoms_10s: Array.isArray(p.symptoms_10s) && p.symptoms_10s.length > 0 ? p.symptoms_10s : ['No_Symptomps'],
            tb_past_history: p.tb_past_history || 'no',
            
            hiv_status: p.hiv_status || 'negative',
            art_status_at_referral: p.art_status_at_referral || '',
            art_number: p.art_number || '',
            remarks: p.remarks || '',
          }));
        }
      } catch (err) {
        console.error('[NewScreeningPage] Error loading record for edit:', err);
      }
    };

    loadEditRecord();
  }, [editId]);

  // Calculate live Unique ID
  const calculatedUniqueId = useMemo(() => {
    return calculateUniqueId(
      formData.screening_state,
      formData.screening_district,
      formData.facility_code
    );
  }, [formData.screening_state, formData.screening_district, formData.facility_code]);

  // High risk flag: >= 3 symptoms selected
  const highRiskAlert = useMemo(() => {
    const syms = formData.symptoms_10s.filter((s) => s !== 'No_Symptomps');
    return syms.length >= 3;
  }, [formData.symptoms_10s]);

  // Juvenile check
  const isJuvenile = useMemo(() => {
    return Number(formData.age) < 18;
  }, [formData.age]);

  // Duplicate Check on Inmate Name Change
  useEffect(() => {
    if (!formData.inmate_name || formData.inmate_name.length < 3 || isEditing) {
      setDuplicateWarning(null);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/cases/check-duplicate?district=${formData.screening_district}&name=${encodeURIComponent(
            formData.inmate_name
          )}&fatherName=${encodeURIComponent(formData.father_husband_name)}`
        );
        if (res.ok) {
          const data = await res.json();
          if (data.hasPotentialDuplicates) {
            setDuplicateWarning(
              `Warning: ${data.duplicates.length} inmate(s) with similar name/details already screened in this district.`
            );
          } else {
            setDuplicateWarning(null);
          }
        }
      } catch {
        // Offline check
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [formData.inmate_name, formData.father_husband_name, formData.screening_district, isEditing]);

  // Auto-save draft locally in IndexedDB (only when creating a new record)
  useEffect(() => {
    if (isEditing) return;

    const saveDraft = async () => {
      try {
        await db.drafts.put({
          localId: 'current_screening_draft',
          formId: 'tb_screening_phase2',
          formVersion: '12',
          lookupDatasetVersion: '2026.1',
          answers: formData as any,
          currentSectionIndex: 0,
          completedSectionIds: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      } catch {
        // Ignore draft put errors in local tests
      }
    };
    saveDraft();
  }, [formData, isEditing]);

  const handleSymptomToggle = (symptomId: string) => {
    let updated: string[];
    if (symptomId === 'No_Symptomps') {
      updated = ['No_Symptomps'];
    } else {
      const withoutNo = formData.symptoms_10s.filter((s) => s !== 'No_Symptomps');
      if (withoutNo.includes(symptomId)) {
        updated = withoutNo.filter((s) => s !== symptomId);
        if (updated.length === 0) updated = ['No_Symptomps'];
      } else {
        updated = [...withoutNo, symptomId];
      }
    }
    setFormData((prev) => ({ ...prev, symptoms_10s: updated }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(isEditing ? 'Saving amended record...' : 'Saving record...');

    const caseId = existingRecord ? existingRecord.submissionId : crypto.randomUUID();
    const idempotencyKey = existingRecord
      ? `amend-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`
      : `coord-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    const casePayload = {
      caseId,
      idempotencyKey,
      formVersion: '12',
      clientSubmittedAt: new Date().toISOString(),
      payload: {
        consent_obtained: formData.consent_obtained as 'yes' | 'no',
        Serial_Number: Number(formData.Serial_Number),
        staff_name: formData.staff_name,
        screening_state: formData.screening_state,
        screening_district: formData.screening_district,
        screening_district_other: formData.screening_district_other || undefined,
        facility_code: formData.facility_code,
        facility_type: formData.facility_type,
        screening_date: formData.screening_date,
        unique_id: calculatedUniqueId,
        inmate_name: formData.inmate_name,
        inmate_type: formData.inmate_type,
        inmate_type_other: formData.inmate_type_other || undefined,
        father_husband_name: formData.father_husband_name,
        date_of_birth: formData.date_of_birth || undefined,
        age: Number(formData.age),
        sex: formData.sex as 'male' | 'female' | 'tg',
        contact_number: formData.contact_number || undefined,
        contact_skip_reason: formData.contact_skip_reason || undefined,
        address_block_house: formData.address_block_house || undefined,
        address_street: formData.address_street || undefined,
        address_city: formData.address_city,
        address_country: formData.address_country,
        address_state: formData.address_state || undefined,
        address_district: formData.address_district || undefined,
        address_district_other: formData.address_district_other || undefined,
        address_state_foreign: formData.address_state_foreign || undefined,
        address_district_foreign: formData.address_district_foreign || undefined,
        address_pin_code: formData.address_pin_code || undefined,
        xray_result: formData.xray_result as 'Suspected_TB_CASE' | 'NORMAL',
        symptoms_10s: formData.symptoms_10s,
        tb_past_history: formData.tb_past_history as 'yes' | 'no',
        hiv_status: formData.hiv_status as 'positive' | 'negative' | 'unknown',
        art_status_at_referral: formData.art_status_at_referral || undefined,
        art_number: formData.art_number || undefined,
        remarks: formData.remarks || undefined,
      },
    };

    try {
      if (isEditing && existingRecord) {
        // Update existing record with bumped revision
        const nextRev = (existingRecord.revisionNumber || 1) + 1;
        await db.submissionQueue.update(existingRecord.localId, {
          payload: casePayload.payload as any,
          revisionNumber: nextRev,
          status: 'ready_to_sync',
          serverStatus: 'pending',
          sheetsStatus: 'pending',
          lastEditedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      } else {
        // Save new record
        await db.submissionQueue.put({
          localId: caseId,
          submissionId: caseId,
          idempotencyKey,
          formId: 'tb_screening_phase2',
          formVersion: '12',
          lookupDatasetVersion: '2026.1',
          payload: casePayload.payload as any,
          status: 'ready_to_sync',
          serverStatus: 'pending',
          sheetsStatus: 'pending',
          retryCount: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      let isSynced = false;
      // Attempt direct API sync if online
      if (navigator.onLine) {
        try {
          const targetUrl = isEditing && existingRecord?.submissionId ? `/api/cases/${existingRecord.submissionId}` : '/api/cases';
          const method = isEditing && existingRecord?.submissionId ? 'PATCH' : 'POST';
          const bodyPayload = isEditing && existingRecord?.submissionId
            ? { ...casePayload.payload, mode: 'phase1', editReason: 'Coordinator amended survey record' }
            : casePayload;

          const res = await fetch(targetUrl, {
            method,
            headers: {
              'Content-Type': 'application/json',
              'x-user-id': 'coord-patel-01',
              'x-user-role': 'coordinator',
              'x-user-state': formData.screening_state,
              'x-user-name': formData.staff_name || 'Prison Coordinator',
            },
            body: JSON.stringify(bodyPayload),
          });

          const targetLocalId = existingRecord ? existingRecord.localId : caseId;
          if (res.ok) {
            isSynced = true;
            await db.submissionQueue.update(targetLocalId, {
              status: 'synced',
              serverStatus: 'accepted',
              updatedAt: new Date().toISOString(),
            });
            setSubmitStatus('Saved to server');
          } else {
            await db.submissionQueue.update(targetLocalId, {
              status: 'failed_retryable',
              updatedAt: new Date().toISOString(),
            });
            setSubmitStatus('Sync failed');
          }
        } catch {
          setSubmitStatus('Saved offline');
        }
      } else {
        setSubmitStatus('Saved offline');
      }

      const isFollowup =
        formData.xray_result === 'Suspected_TB_CASE' ||
        formData.symptoms_10s.some((s) => s !== 'No_Symptomps') ||
        formData.tb_past_history === 'yes';

      const confirmationUrl = `/screening/confirmation?caseId=${encodeURIComponent(
        caseId
      )}&uniqueId=${encodeURIComponent(calculatedUniqueId)}&state=${encodeURIComponent(
        formData.screening_state
      )}&district=${encodeURIComponent(
        formData.screening_district
      )}&inmateName=${encodeURIComponent(
        formData.inmate_name
      )}&followup=${isFollowup}&synced=${isSynced}&submittedAt=${encodeURIComponent(
        new Date().toLocaleString()
      )}`;

      setTimeout(() => {
        router.push(confirmationUrl);
      }, 600);
    } catch (err: any) {
      setSubmitStatus('Saved offline');
      setTimeout(() => {
        router.push('/sync');
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // State filtered district choices
  const filteredDistricts = useMemo(() => {
    return (TB_CHOICE_LISTS.districts_list || []).filter(
      (d) => !d.stateFilter || d.stateFilter === formData.screening_state
    );
  }, [formData.screening_state]);

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Header
        activeRole="coordinator"
        activeLanguage={lang}
        onLanguageChange={setLang}
      />

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Banner */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${isEditing ? 'text-amber-800 bg-amber-50 border-amber-200' : 'text-blue-700 bg-blue-50 border-blue-200'}`}>
              {isEditing ? `Amending Submission • Rev ${(existingRecord?.revisionNumber || 1) + 1}` : 'Phase 1 Screening Form'}
            </span>
            <h1 className="text-xl font-extrabold text-slate-900 mt-2">
              {isEditing ? 'Amend Screening Record' : 'TB Screening & Case Registration'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditing
                ? `Updating canonical record ${existingRecord?.submissionId || ''} with full audit history`
                : 'Prison Coordinator & Peer Volunteer Single-Page Entry • Form Version 12'}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-right">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Auto Unique ID
            </div>
            <div className="text-sm font-mono font-bold text-blue-700 tracking-tight">
              {calculatedUniqueId}
            </div>
          </div>
        </div>

        {duplicateWarning && (
          <div className="bg-amber-50 border border-amber-300 rounded-lg p-3.5 mb-6 text-amber-800 text-xs font-medium flex items-center gap-2">
            <span className="text-base font-bold">⚠️</span>
            <span>{duplicateWarning}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* 1 of 10: Consent */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">1</span>
              <span>1 of 10 | {TBScreeningSurveyV12.groups[0]?.label[lang] || TBScreeningSurveyV12.groups[0]?.label?.en || 'Consent'}</span>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-800">
                Verbal consent obtained from inmate? <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, consent_obtained: 'yes' })}
                  className={`pill-option flex-1 justify-center ${formData.consent_obtained === 'yes' ? 'selected' : ''}`}
                >
                  Yes (सहमति ली गई)
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, consent_obtained: 'no' })}
                  className={`pill-option flex-1 justify-center ${formData.consent_obtained === 'no' ? 'selected' : ''}`}
                >
                  No (सहमति नहीं)
                </button>
              </div>
            </div>
          </section>

          {/* 2 of 10: Screening Details */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">2</span>
              <span>2 of 10 | Screening Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Serial Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formData.Serial_Number}
                  onChange={(e) => setFormData({ ...formData, Serial_Number: Number(e.target.value) })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Staff / Volunteer Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.staff_name}
                  onChange={(e) => setFormData({ ...formData, staff_name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date of Screening <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.screening_date}
                  onChange={(e) => setFormData({ ...formData, screening_date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  State (Screening Location) <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.screening_state}
                  onChange={(e) => setFormData({ ...formData, screening_state: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {(TB_CHOICE_LISTS.qp6ix67 || []).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label[lang] || opt.label.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  District (Screening Location) <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.screening_district}
                  onChange={(e) => setFormData({ ...formData, screening_district: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {filteredDistricts.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label[lang] || opt.label.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Facility Code & Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.facility_code}
                  onChange={(e) => setFormData({ ...formData, facility_code: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {(TB_CHOICE_LISTS.wi7ed74 || []).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.id} - {opt.label[lang] || opt.label.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* 3 of 10: Inmate Identity */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">3</span>
              <span>3 of 10 | Inmate Identity</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Inmate Name (as per prison register) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter full legal name"
                  value={formData.inmate_name}
                  onChange={(e) => setFormData({ ...formData, inmate_name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Inmate Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.inmate_type}
                  onChange={(e) => setFormData({ ...formData, inmate_type: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {(TB_CHOICE_LISTS.zr31w39 || []).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label[lang] || opt.label.en}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Father / Husband's Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter father or husband name"
                  value={formData.father_husband_name}
                  onChange={(e) => setFormData({ ...formData, father_husband_name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 4 of 10: Demographics */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">4</span>
              <span>4 of 10 | Demographics</span>
            </div>

            {isJuvenile && (
              <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 mb-4 text-xs font-semibold text-amber-800">
                [ ! ] JUVENILE (Under 18): Ensure JH-CCI child welfare protocols are strictly followed.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Age (Completed Years) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="120"
                  required
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sex <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.sex}
                  onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {(TB_CHOICE_LISTS.uy7wx80 || []).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label[lang] || opt.label.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Number (10 digits)
                </label>
                <input
                  type="text"
                  placeholder="Optional"
                  value={formData.contact_number}
                  onChange={(e) => setFormData({ ...formData, contact_number: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 5 of 10: Address */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">5</span>
              <span>5 of 10 | Address Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  City / Village <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.address_city}
                  onChange={(e) => setFormData({ ...formData, address_city: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Country of Origin <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.address_country}
                  onChange={(e) => setFormData({ ...formData, address_country: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  {(TB_CHOICE_LISTS.country_list || []).map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label[lang] || opt.label.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PIN Code
                </label>
                <input
                  type="text"
                  placeholder="6 digits"
                  value={formData.address_pin_code}
                  onChange={(e) => setFormData({ ...formData, address_pin_code: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 6 of 10: TB Screening & 10S Symptoms */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">6</span>
              <span>6 of 10 | Chest X-Ray & 10S Symptoms</span>
            </div>

            {highRiskAlert && (
              <div className="bg-red-50 border border-red-300 rounded-lg p-3.5 mb-4 text-xs font-bold text-red-800 flex items-center gap-2">
                <span>🚨</span>
                <span>HIGH RISK: 3 or more symptoms present. Immediate Phase 2 referral required.</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-2">
                  Chest X-Ray Result <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, xray_result: 'NORMAL' })}
                    className={`pill-option justify-center ${formData.xray_result === 'NORMAL' ? 'selected' : ''}`}
                  >
                    NORMAL (सामान्य)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, xray_result: 'Suspected_TB_CASE' })}
                    className={`pill-option justify-center border-amber-300 ${formData.xray_result === 'Suspected_TB_CASE' ? 'selected bg-amber-50 text-amber-900 border-amber-500' : ''}`}
                  >
                    Suspected TB CASE (संदिग्ध टीबी)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-2">
                  10S Symptoms Present (Select all that apply) <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(TB_CHOICE_LISTS.oq8ua69 || []).map((sym) => {
                    const isSelected = formData.symptoms_10s.includes(sym.id);
                    return (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => handleSymptomToggle(sym.id)}
                        className={`pill-option justify-between text-left ${isSelected ? 'selected' : ''}`}
                      >
                        <span>{sym.label[lang] || sym.label.en}</span>
                        {isSelected && <span className="text-blue-600 font-bold ml-1">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Past History of TB? <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, tb_past_history: 'yes' })}
                    className={`pill-option flex-1 justify-center ${formData.tb_past_history === 'yes' ? 'selected' : ''}`}
                  >
                    Yes (हाँ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, tb_past_history: 'no' })}
                    className={`pill-option flex-1 justify-center ${formData.tb_past_history === 'no' ? 'selected' : ''}`}
                  >
                    No (नहीं)
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 8 of 10: HIV Status */}
          <section className="form-group-card">
            <div className="form-group-title">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">8</span>
              <span>8 of 10 | HIV Status</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {(TB_CHOICE_LISTS.lc95g29 || []).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, hiv_status: opt.id as any })}
                  className={`pill-option justify-center ${formData.hiv_status === opt.id ? 'selected' : ''}`}
                >
                  {opt.label[lang] || opt.label.en}
                </button>
              ))}
            </div>
          </section>

          {/* Sticky Mobile Action Footer */}
          <div className="sticky-action-footer flex items-center justify-between rounded-t-xl shadow-lg">
            <div className="text-xs text-slate-600 font-medium">
              {submitStatus ? (
                <span className="font-semibold text-blue-700">{submitStatus}</span>
              ) : (
                <span>{isEditing ? 'Editing existing record' : 'Auto-saving draft locally'}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50 touch-target"
            >
              {isSubmitting
                ? 'Saving...'
                : isEditing
                  ? `Save Amendment (Rev ${(existingRecord?.revisionNumber || 1) + 1})`
                  : 'Submit Phase 1 Record'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default function NewScreeningPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center text-xs font-semibold text-slate-500">
          Loading screening record...
        </div>
      }
    >
      <ScreeningFormInner />
    </Suspense>
  );
}
