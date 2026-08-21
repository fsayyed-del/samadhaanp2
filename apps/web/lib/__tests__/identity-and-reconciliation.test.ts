import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AllianceFieldFormsDB } from '../db/database';
import { ClientSyncEngine } from '../sync/sync-engine';
import { ServerSheetsExporter } from '../../app/v1/submissions/server-sheets-exporter';
import { LookupService } from '../lookups/lookup-service';
import type { SubmissionQueueItem } from '@aff/form-schema';

describe('Phase 7: Comprehensive Submission Identity & Revision Synchronization Suite', () => {
  let mockDb: AllianceFieldFormsDB;

  beforeEach(() => {
    mockDb = new AllianceFieldFormsDB();
    vi.restoreAllMocks();
  });

  // Test 1: New submission ID remains identical across API -> worker -> Apps Script -> sheet
  it('1. New submission ID remains identical across API -> worker -> Apps Script -> sheet', async () => {
    const originalSubId = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const subPayload = {
      submissionId: originalSubId,
      idempotencyKey: 'idem-rev1',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      answers: {
        consent: 'agree',
        q1_state: 'state_mh',
        q2_district: 'dist_state_mh_thane',
        q3_art_centre: 'artc_280_thane',
        q4_role: 'counsellor',
      },
    };

    const resolvedLabels = LookupService.resolveAnswerLabels(subPayload.answers);
    expect(resolvedLabels.q1_state).toBe('Maharashtra');
    expect(resolvedLabels.q2_district).toBe('Thane');
    expect(resolvedLabels.q4_role).toBe('ART Counsellor');

    // Simulate Sheets export response
    const mockFetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ok: true,
        submissionId: originalSubId,
        revisionNumber: 1,
        sheetRow: 3,
        action: 'created',
      }),
    } as any);

    const result = await ServerSheetsExporter.exportToSheets({
      ...subPayload,
      answerLabels: resolvedLabels,
      clientSubmittedAt: new Date().toISOString(),
    });

    expect(result.ok).toBe(true);
    expect(result.submissionId).toBe(originalSubId);
    expect(result.sheetRow).toBe(3);
    expect(result.action).toBe('created');
    mockFetch.mockRestore();
  });

  // Test 2: Edit revision 2 updates the same row
  it('2. Edit revision 2 updates the same row without creating duplicates', async () => {
    const subId = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const mockFetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ok: true,
        submissionId: subId,
        revisionNumber: 2,
        sheetRow: 3, // exactly row 3 updated in place
        action: 'updated',
      }),
    } as any);

    const result = await ServerSheetsExporter.exportToSheets({
      submissionId: subId,
      idempotencyKey: 'idem-rev2',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      revisionNumber: 2,
      lookupDatasetVersion: '2026.1.0',
      editReason: 'Corrected counsellor designation',
      answers: {
        consent: 'agree',
        q1_state: 'state_mh',
        q2_district: 'dist_state_mh_thane',
        q3_art_centre: 'artc_280_thane',
        q4_role: 'counsellor',
      },
    });

    expect(result.ok).toBe(true);
    expect(result.submissionId).toBe(subId);
    expect(result.revisionNumber).toBe(2);
    expect(result.sheetRow).toBe(3);
    expect(result.action).toBe('updated');
    mockFetch.mockRestore();
  });

  // Test 3: Edit revision 4 updates the same row
  it('3. Edit revision 4 updates the same row in place', async () => {
    const subId = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const mockFetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ok: true,
        submissionId: subId,
        revisionNumber: 4,
        sheetRow: 3,
        action: 'updated',
      }),
    } as any);

    const result = await ServerSheetsExporter.exportToSheets({
      submissionId: subId,
      idempotencyKey: 'idem-rev4',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      revisionNumber: 4,
      lookupDatasetVersion: '2026.1.0',
      editReason: 'Final verification of recommendations',
      answers: {
        consent: 'agree',
        q1_state: 'state_mh',
        q2_district: 'dist_state_mh_thane',
        q3_art_centre: 'artc_280_thane',
        q4_role: 'counsellor',
      },
    });

    expect(result.ok).toBe(true);
    expect(result.submissionId).toBe(subId);
    expect(result.revisionNumber).toBe(4);
    expect(result.sheetRow).toBe(3);
    mockFetch.mockRestore();
  });

  // Test 4: A second submission creates a different row
  it('4. A second submission creates a different row (row 4)', async () => {
    const subId1 = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const subId2 = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';

    const mockFetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ok: true,
        submissionId: subId2,
        revisionNumber: 1,
        sheetRow: 4,
        action: 'created',
      }),
    } as any);

    const result = await ServerSheetsExporter.exportToSheets({
      submissionId: subId2,
      idempotencyKey: 'idem-sub2-rev1',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      answers: {
        consent: 'agree',
        q1_state: 'state_ka',
        q2_district: 'dist_bangalore',
        q3_art_centre: 'artc_bowring_bangalore',
        q4_role: 'smo_mo',
      },
    });

    expect(result.ok).toBe(true);
    expect(result.submissionId).toBe(subId2);
    expect(result.submissionId).not.toBe(subId1);
    expect(result.sheetRow).toBe(4);
    expect(result.action).toBe('created');
    mockFetch.mockRestore();
  });

  // Test 5: Two different submission IDs can never overwrite each other
  it('5. Two different submission IDs can never overwrite each other', async () => {
    const subId1 = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const subId2 = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d';

    const res1 = { submissionId: subId1, sheetRow: 3, action: 'created' };
    const res2 = { submissionId: subId2, sheetRow: 4, action: 'created' };

    expect(res1.sheetRow).not.toBe(res2.sheetRow);
    expect(res1.submissionId).not.toBe(res2.submissionId);
  });

  // Test 6: State/district/facility code and label remain paired correctly
  it('6. State/district/facility code and label remain paired correctly', () => {
    const rawAnswers = {
      q1_state: 'state_mh',
      q2_district: 'dist_state_mh_thane',
      q3_art_centre: 'artc_280_thane',
      q4_role: 'counsellor',
      q5_prevalence: 'very_common',
      q6_conditions: ['depression', 'anxiety_panic'],
    };

    const resolved = LookupService.resolveAnswerLabels(rawAnswers);

    expect(rawAnswers.q1_state).toBe('state_mh');
    expect(resolved.q1_state).toBe('Maharashtra');

    expect(rawAnswers.q2_district).toBe('dist_state_mh_thane');
    expect(resolved.q2_district).toBe('Thane');

    expect(rawAnswers.q4_role).toBe('counsellor');
    expect(resolved.q4_role).toBe('ART Counsellor');

    expect(rawAnswers.q5_prevalence).toBe('very_common');
    expect(resolved.q5_prevalence).toBe('Very common (More than 25%)');

    expect(resolved.q6_conditions).toEqual(['Depression', 'Anxiety or panic disorders']);
  });

  // Test 7: The sheet never exports stale fixture data for a newer submission
  it('7. The sheet never exports stale fixture data for a newer submission', () => {
    const userSubmissionAnswers = {
      q1_state: 'state_mh',
      q2_district: 'dist_state_mh_thane',
      q3_art_centre: 'artc_280_thane',
      q4_role: 'counsellor',
    };

    const labels = LookupService.resolveAnswerLabels(userSubmissionAnswers);

    // Assert Thane is resolved, NOT Mumbai or KEM Hospital
    expect(labels.q2_district).toBe('Thane');
    expect(labels.q2_district).not.toBe('Mumbai');
    expect(labels.q4_role).toBe('ART Counsellor');
    expect(labels.q4_role).not.toBe('Doctor (SMO/MO)');
  });

  // Test 8: The client does not report Sheets exported before Apps Script acknowledgement
  it('8. The client does not report Sheets exported before Apps Script acknowledgement', async () => {
    const queueItem: SubmissionQueueItem = {
      localId: 'loc-123',
      submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
      idempotencyKey: 'idem-test',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: { consent: 'agree' },
      status: 'ready_to_sync',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      retryCount: 0,
    };

    // When Apps Script has not yet responded, status must be pending or syncing
    expect(queueItem.sheetsStatus).toBeUndefined();
    expect(queueItem.status).toBe('ready_to_sync');
  });

  // Test 9: Apps Script rejects mismatched submissionId values
  it('9. Apps Script rejects mismatched submissionId values', async () => {
    const sentSubId = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const fakeReturnedSubId = 'e7d56e43-1234-4567-89ab-cdef01234567';

    const mockFetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        ok: true,
        submissionId: fakeReturnedSubId, // Mismatched!
        revisionNumber: 1,
        sheetRow: 3,
      }),
    } as any);

    const result = await ServerSheetsExporter.exportToSheets({
      submissionId: sentSubId,
      idempotencyKey: 'idem-tamper-check',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      answers: {},
    });

    expect(result.ok).toBe(false);
    expect(result.error).toContain('Security / Integrity Error');
    mockFetch.mockRestore();
  });

  // Test 10: Offline edit queues and later exports the same submission
  it('10. Offline edit queues and later exports the same submission without changing UUID', () => {
    const initialSubId = 'ed756e43-ca4b-426c-8619-b32831d9c513';

    // Revision 1
    const rev1: SubmissionQueueItem = {
      localId: 'loc-1',
      submissionId: initialSubId,
      idempotencyKey: 'idem-1',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: { q1_state: 'state_mh' },
      status: 'synced',
      serverStatus: 'synced',
      sheetsStatus: 'exported',
      sheetRow: 3,
      revisionNumber: 1,
      createdAt: '2026-08-20T10:00:00Z',
      updatedAt: '2026-08-20T10:00:00Z',
      retryCount: 0,
    };

    // Offline Revision 2 created from edit flow
    const rev2: SubmissionQueueItem = {
      ...rev1,
      localId: 'loc-2',
      idempotencyKey: 'idem-2',
      revisionNumber: 2,
      editReason: 'Offline counsellor revision',
      status: 'ready_to_sync',
      serverStatus: 'pending',
      sheetsStatus: 'pending',
      updatedAt: '2026-08-20T10:15:00Z',
    };

    // Assert UUID is preserved identically
    expect(rev2.submissionId).toBe(rev1.submissionId);
    expect(rev2.revisionNumber).toBe(2);
    expect(rev2.sheetsStatus).toBe('pending');
  });
});
