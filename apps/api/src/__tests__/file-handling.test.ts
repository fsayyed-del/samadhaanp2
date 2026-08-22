import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { buildServer } from '../server';
import { DatabaseClient } from '../db/client';
import type { FastifyInstance } from 'fastify';

describe('File Handling & Attachment Upload Intent Suite (Gate 7)', () => {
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

  it('1. Generates secure SAS upload intent for permitted DICOM & PDF files', async () => {
    const caseId = crypto.randomUUID();
    DatabaseClient.createCase(
      {
        caseId,
        idempotencyKey: 'idem-file-01',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 401,
          staff_name: 'Coordinator',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822400001',
          inmate_name: 'File Inmate',
          inmate_type: 'under_trial',
          father_husband_name: 'Father',
          age: 33,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'Suspected_TB_CASE',
          symptoms_10s: ['cough_of_any_duration'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      } as any,
      { id: 'coord-1', displayName: 'Coordinator', role: 'coordinator' }
    );

    // Request DICOM upload intent
    const dicomRes = await fetch(`${baseUrl}/api/cases/${caseId}/attachments/intent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId,
        fileType: 'DICOM',
        mimeType: 'application/dicom',
        fileSizeBytes: 12 * 1024 * 1024, // 12 MB
        sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      }),
    });

    expect(dicomRes.status).toBe(201);
    const dicomData = await dicomRes.json();
    expect(dicomData.uploadUrl).toBeDefined();
    expect(dicomData.storageKey).toContain(caseId);
    expect(dicomData.storageKey).toContain('dicom');
  });

  it('2. Rejects unauthorized file types (e.g. executable/script)', async () => {
    const caseId = crypto.randomUUID();
    DatabaseClient.createCase(
      {
        caseId,
        idempotencyKey: 'idem-file-02',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 402,
          staff_name: 'Coordinator',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822400002',
          inmate_name: 'File Inmate 2',
          inmate_type: 'under_trial',
          father_husband_name: 'Father',
          age: 33,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'NORMAL',
          symptoms_10s: ['No_Symptomps'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      } as any,
      { id: 'coord-1', displayName: 'Coordinator', role: 'coordinator' }
    );

    const badRes = await fetch(`${baseUrl}/api/cases/${caseId}/attachments/intent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId,
        fileType: 'PDF',
        mimeType: 'application/x-msdownload',
        fileSizeBytes: 1024,
        sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      }),
    });

    expect(badRes.status).toBe(400);
    const badData = await badRes.json();
    expect(badData.code).toBe('INVALID_FILE_TYPE');
  });

  it('3. Rejects oversized files (> 30MB)', async () => {
    const caseId = crypto.randomUUID();
    DatabaseClient.createCase(
      {
        caseId,
        idempotencyKey: 'idem-file-03',
        formVersion: '12',
        clientSubmittedAt: new Date().toISOString(),
        payload: {
          consent_obtained: 'yes',
          Serial_Number: 403,
          staff_name: 'Coordinator',
          screening_state: 'gujarat',
          screening_district: 'ahmedabad',
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: '2026-08-22',
          unique_id: 'GJAHCJ20260822400003',
          inmate_name: 'File Inmate 3',
          inmate_type: 'under_trial',
          father_husband_name: 'Father',
          age: 33,
          sex: 'male',
          address_city: 'Ahmedabad',
          address_country: 'india',
          xray_result: 'NORMAL',
          symptoms_10s: ['No_Symptomps'],
          tb_past_history: 'no',
          hiv_status: 'negative',
        },
      } as any,
      { id: 'coord-1', displayName: 'Coordinator', role: 'coordinator' }
    );

    const oversizeRes = await fetch(`${baseUrl}/api/cases/${caseId}/attachments/intent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-id': 'coord-1',
        'x-user-role': 'coordinator',
        'x-user-state': 'gujarat',
      },
      body: JSON.stringify({
        caseId,
        fileType: 'PDF',
        mimeType: 'application/pdf',
        fileSizeBytes: 35 * 1024 * 1024, // 35MB > 30MB limit
        sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      }),
    });

    expect(oversizeRes.status).toBe(400);
    const errData = await oversizeRes.json();
    expect(errData.code).toBe('FILE_TOO_LARGE');
  });
});
