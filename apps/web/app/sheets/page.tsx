'use client';

import React, { useState } from 'react';
import type { SupportedLanguage } from '@aff/form-schema';
import type { UserRole } from '@aff/contracts';
import { Header } from '../../components/layout/Header';

export default function SheetsSyncPage() {
  const [role, setRole] = useState<UserRole>('spm_me');
  const [lang, setLang] = useState<SupportedLanguage>('en');
  const [stateCode, setStateCode] = useState('gujarat');
  const [sheetId, setSheetId] = useState('1A2B3C4D_Gujarat_TB_Register_2026');
  const [stagedBatch, setStagedBatch] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleStageSample = async () => {
    setLoading(true);
    setActionMessage(null);

    const sampleRows = [
      {
        unique_id: 'GJAHCJ20260822100000',
        inmate_name: 'Ramesh Patel',
        screening_state: 'gujarat',
        screening_district: 'ahmedabad',
        sputum_sample_id: 'SP-998811',
        tb_diagnosed: 'yes',
        att_start_date: '2026-08-23',
      },
      {
        unique_id: 'GJSUCJ20260822100099',
        inmate_name: 'Dinesh Solanki',
        screening_state: 'gujarat',
        screening_district: 'surat',
        Serial_Number: 45,
        xray_result: 'NORMAL',
        symptoms_10s: ['No_Symptomps'],
      },
      {
        inmate_name: '', // Invalid row
        screening_state: 'gujarat',
      },
    ];

    try {
      const res = await fetch('/api/sheets/import-batches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'spm-officer-1',
          'x-user-role': role,
          'x-user-state': stateCode,
        },
        body: JSON.stringify({
          stateCode,
          sourceSheetId: sheetId,
          rawRows: sampleRows,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setStagedBatch(data);
        setActionMessage('Batch successfully staged for preview & validation.');
      } else {
        const err = await res.json();
        setActionMessage(`Failed to stage batch: ${err.message}`);
      }
    } catch {
      setActionMessage('Failed to connect to API server.');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!stagedBatch) return;
    if (role === 'coordinator') {
      alert('Forbidden: Only SPM / M&E or Platform Administrator can approve Sheet import batches.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/sheets/import-batches/${stagedBatch.batchId}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'spm-officer-1',
          'x-user-role': role,
          'x-user-state': stateCode,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setActionMessage(`Approved! ${data.appliedRowCount} rows committed to canonical store.`);
        setStagedBatch((prev: any) => ({ ...prev, status: 'approved' }));
      } else {
        const err = await res.json();
        setActionMessage(`Approval failed: ${err.message}`);
      }
    } catch {
      setActionMessage('Failed to connect to API server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Header activeRole={role} onRoleChange={setRole} activeLanguage={lang} onLanguageChange={setLang} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-2.5 py-1 rounded border border-slate-300">
              Bidirectional Google Sheets Bridge
            </span>
            <h1 className="text-xl font-black text-slate-900 mt-2">
              Import Inbox & Sheet Staging
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Securely stage and approve field spreadsheet edits into the canonical database
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleStageSample}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all disabled:opacity-50"
            >
              Stage Sample Sheet Rows
            </button>
          </div>
        </div>

        {actionMessage && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 text-xs text-blue-900 font-semibold flex items-center gap-2">
            <span>ℹ️</span>
            <span>{actionMessage}</span>
          </div>
        )}

        {/* Configuration Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">State Workbook Target</label>
            <select
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="gujarat">Gujarat State TB Register</option>
              <option value="maharashtra">Maharashtra State TB Register</option>
              <option value="madhya_pradesh">Madhya Pradesh State TB Register</option>
              <option value="uttarakhand">Uttarakhand State TB Register</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Connected Google Sheet ID</label>
            <input
              type="text"
              value={sheetId}
              onChange={(e) => setSheetId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Staging Preview Table */}
        {stagedBatch ? (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm mb-6">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-bold text-slate-900 text-xs">Batch Preview: {stagedBatch.batchId}</span>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Total: {stagedBatch.totalRows} • Valid New: {stagedBatch.validNewCount} • Valid Updates: {stagedBatch.validUpdateCount} • Invalid: {stagedBatch.invalidCount}
                </div>
              </div>

              {role === 'coordinator' ? (
                <div className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-300 rounded px-3 py-1.5">
                  Coordinators cannot approve imports. SPM / M&E approval required.
                </div>
              ) : (
                <button
                  onClick={handleApprove}
                  disabled={loading || stagedBatch.status === 'approved'}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-all disabled:opacity-50"
                >
                  {stagedBatch.status === 'approved' ? '✓ Batch Approved' : 'Approve & Commit to Database'}
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 uppercase tracking-wider text-[10px] font-bold">
                  <tr>
                    <th className="py-2.5 px-4">Row</th>
                    <th className="py-2.5 px-4">Classification</th>
                    <th className="py-2.5 px-4">Unique ID</th>
                    <th className="py-2.5 px-4">Payload Summary</th>
                    <th className="py-2.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {stagedBatch.rows?.map((r: any) => (
                    <tr key={r.rowIndex} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-mono">#{r.rowIndex + 1}</td>
                      <td className="py-2.5 px-4">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                            r.validationStatus === 'valid_new'
                              ? 'bg-emerald-100 text-emerald-800'
                              : r.validationStatus === 'valid_update'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {r.validationStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-mono font-bold text-blue-700">
                        {r.uniqueId || '—'}
                      </td>
                      <td className="py-2.5 px-4">
                        <pre className="text-[11px] font-mono bg-slate-50 p-1.5 rounded border border-slate-200 max-w-md overflow-x-auto">
                          {JSON.stringify(r.rawPayload, null, 2)}
                        </pre>
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="text-[11px] font-semibold text-slate-600">
                          {r.appliedStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-sm font-bold text-slate-800">No Active Import Batch</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Click "Stage Sample Sheet Rows" above to simulate fetching changes from the state Google Sheet workbook.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
