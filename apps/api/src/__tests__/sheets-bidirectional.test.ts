import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import type { FastifyInstance } from 'fastify';

describe('Bidirectional Google Sheets Sync & Import Inbox Suite (Gate 8)', () => {
  let app: FastifyInstance;
  let baseUrl: string;

  beforeAll(async () => {
    app = buildServer();
    baseUrl = await app.listen({ port: 0, host: '127.0.0.1' });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    DatabaseClient.resetTestData();
  });

  it('1. Phase 1 creation enqueues transactional outbox job targeted to state workbook', async () => {
    const caseId = crypto.randomUUID();
    const res = await fetch(`${baseUrl}/api/cases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId,
        idempotencyKey: 'idem-sheets-01',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 301,
          staff_name: 'Coordinator',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822300001',
          inmate_name: 'Harish Bhai',
          inmate_type: 'convicted',
          father_husband_name: 'Bhai',
          age: 36,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'NORMAL',
          symptoms_10s: ['No_Symptomps'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      }),
    });
    expect(res.status).toBe(201);

    const jobs = DatabaseClient.claimOutboxBatch('sheets_export', 10);
    expect(jobs.length).toBe(1);
    expect(jobs[0].caseId).toBe(caseId);
    expect(jobs[0].payload.stateCode).toBe('gujarat');
  });

  it('2. Import Inbox: Stages valid new rows and valid updates', async () => {
    const stageRes = await fetch(`${baseUrl}/api/sheets/import-batches`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-1',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        stateCode: 'gujarat',
        sourceSheetId: '1Sheet_Gujarat_2026',
        rawRows: [
          {
            unique_id: 'GJAHCJ20260822300099',
            inmate_name: 'Prakash Rao',
            screening_state: 'gujarat',
            screening_district: 'ahmedabad',
            Serial_Number: 302,
            xray_result: 'NORMAL',
            symptoms_10s: ['No_Symptomps'],
          },
          {
            inmate_name: '', // Invalid row
            screening_state: 'gujarat',
          },
        ],
      }),
    });

    expect(stageRes.status).toBe(201);
    const batch = await stageRes.json();
    expect(batch.totalRows).toBe(2);
    expect(batch.validNewCount).toBe(1);
    expect(batch.invalidCount).toBe(1);
    expect(batch.status).toBe('pending_approval');

    // 3. Coordinator cannot approve Sheet import batch (403)
    const unauthApprove = await fetch(`${baseUrl}/api/sheets/import-batches/${batch.batchId}/approve`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({}),
    });
    expect(unauthApprove.status).toBe(403);

    // 4. SPM / M&E approves valid batch
    const authApprove = await fetch(`${baseUrl}/api/sheets/import-batches/${batch.batchId}/approve`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'spm-1',
        'x-user-role': 'spm_me',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({}),
    });
    expect(authApprove.status).toBe(200);
    const approveData = await authApprove.json();
    expect(approveData.status).toBe('approved');
    expect(approveData.appliedRowCount).toBe(1);
  });
});
