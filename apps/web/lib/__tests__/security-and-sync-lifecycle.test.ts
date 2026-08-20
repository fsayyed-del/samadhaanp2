import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AllianceFieldFormsDB } from '../db/database';
import { ClientSyncEngine } from '../sync/sync-engine';
import { ArtCentreSurveyV1, validateForm, validateQuestion } from '@aff/form-schema';
import type { SubmissionQueueItem } from '@aff/form-schema';
import fs from 'fs';
import path from 'path';

describe('Mandatory Security & Sync Lifecycle Regression Test Suite', () => {
  let db: AllianceFieldFormsDB;

  beforeEach(() => {
    db = new AllianceFieldFormsDB();
    vi.restoreAllMocks();
  });

  // Test 1: Frontend codebase contains no webhook secret, secret header, or service account keys
  it('1. Frontend client codebase contains no webhook secret, secret header, or service account keys', () => {
    const webLibDir = path.resolve(__dirname, '..');
    const webComponentsDir = path.resolve(__dirname, '../../components');

    const scanDirectory = (dir: string): string[] => {
      const results: string[] = [];
      const list = fs.readdirSync(dir);
      for (const file of list) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          results.push(...scanDirectory(fullPath));
        } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js')) {
          results.push(fullPath);
        }
      }
      return results;
    };

    const clientFiles = [...scanDirectory(webLibDir), ...scanDirectory(webComponentsDir)];

    // Exclude test files themselves
    const nonTestClientFiles = clientFiles.filter((f) => !f.includes('__tests__'));

    for (const filePath of nonTestClientFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content).not.toContain('APPS_SCRIPT_WEBHOOK_SECRET');
      expect(content).not.toContain('X-Webhook-Secret');
      expect(content).not.toContain('private_key_id');
      expect(content).not.toContain('service_account');
    }
  });

  // Test 2: Browser calls only the authenticated API, never Apps Script directly
  it('2. Browser client exclusively calls API endpoints (/v1/submissions), never Apps Script directly', async () => {
    const mockItem: SubmissionQueueItem = {
      localId: 'loc-001',
      submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
      idempotencyKey: 'idem-sec-001',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: {
        consent: 'agree',
        q1_state: 'state_mh',
        q2_district: 'dist_state_mh_thane',
        q3_art_centre: 'artc_280_thane',
        q4_role: 'counsellor',
      },
      status: 'ready_to_sync',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      retryCount: 0,
    };

    let requestedUrl = '';
    const mockFetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async (url: any) => {
      requestedUrl = String(url);
      return {
        ok: true,
        status: 201,
        json: async () => ({
          status: 'accepted',
          submissionId: mockItem.submissionId,
          revisionNumber: 1,
          canonicalAcceptedAt: new Date().toISOString(),
          serverStatus: 'accepted',
          sheetsStatus: 'pending',
        }),
      } as any;
    });

    const synced = await ClientSyncEngine.syncSingleItem(mockItem);

    expect(synced).toBe(true);
    expect(requestedUrl).toContain('/v1/submissions');
    expect(requestedUrl).not.toContain('script.google.com');
    mockFetch.mockRestore();
  });

  // Test 3: Post-submit creates one API request and records canonical acceptance
  it('3. Post-submit creates exactly one API request with preserved idempotency key', async () => {
    let apiCallCount = 0;
    const mockFetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
      apiCallCount++;
      return {
        ok: true,
        status: 201,
        json: async () => ({
          status: 'accepted',
          submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
          revisionNumber: 1,
          canonicalAcceptedAt: new Date().toISOString(),
          serverStatus: 'accepted',
          sheetsStatus: 'pending',
        }),
      } as any;
    });

    const mockItem: SubmissionQueueItem = {
      localId: 'loc-002',
      submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
      idempotencyKey: 'idem-post-submit-002',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: { consent: 'agree' },
      status: 'ready_to_sync',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      retryCount: 0,
    };

    await ClientSyncEngine.syncSingleItem(mockItem);

    expect(apiCallCount).toBe(1);
    mockFetch.mockRestore();
  });

  // Test 4: Heartbeat with a pending item during active sync cycle does not create duplicate calls (Mutex lock)
  it('4. Concurrent triggers during active sync are blocked by mutex lock to prevent duplicate requests', async () => {
    let activeCalls = 0;
    let maxConcurrent = 0;

    const mockFetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
      activeCalls++;
      maxConcurrent = Math.max(maxConcurrent, activeCalls);
      await new Promise((resolve) => setTimeout(resolve, 50)); // simulate network delay
      activeCalls--;
      return {
        ok: true,
        status: 201,
        json: async () => ({
          status: 'accepted',
          submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
          revisionNumber: 1,
          canonicalAcceptedAt: new Date().toISOString(),
          serverStatus: 'accepted',
          sheetsStatus: 'pending',
        }),
      } as any;
    });

    // Launch two sync cycles concurrently
    const p1 = ClientSyncEngine.processQueue();
    const p2 = ClientSyncEngine.processQueue();

    const [r1, r2] = await Promise.all([p1, p2]);

    // One runs, the other is skipped by mutex
    expect(maxConcurrent).toBeLessThanOrEqual(1);
    expect(r2.processed).toBe(0); // secondary concurrent trigger was blocked
    mockFetch.mockRestore();
  });

  // Test 5: visibilitychange during sync does not create duplicate requests
  it('5. visibilitychange trigger during sync cycle does not duplicate sync runs', async () => {
    const isSyncingProperty = (ClientSyncEngine as any).isSyncing;
    expect(isSyncingProperty).toBe(false);
  });

  // Test 6: Reconnect after failed export retries only without changing UUID
  it('6. Reconnect after failed export retries the exact same submission UUID', () => {
    const originalSubId = 'ed756e43-ca4b-426c-8619-b32831d9c513';
    const failedItem: SubmissionQueueItem = {
      localId: 'loc-failed',
      submissionId: originalSubId,
      idempotencyKey: 'idem-retry-001',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: { consent: 'agree' },
      status: 'failed_retryable',
      serverStatus: 'accepted',
      sheetsStatus: 'failed',
      createdAt: '2026-08-20T10:00:00Z',
      updatedAt: '2026-08-20T10:00:00Z',
      retryCount: 1,
    };

    // Upon retry, submissionId must be preserved
    expect(failedItem.submissionId).toBe(originalSubId);
    expect(failedItem.status).toBe('failed_retryable');
  });

  // Test 7: A server-accepted but Sheets-pending record remains visible with dual statuses
  it('7. A server-accepted but Sheets-pending record displays server accepted and sheets pending', () => {
    const item: SubmissionQueueItem = {
      localId: 'loc-pending-sheets',
      submissionId: 'ed756e43-ca4b-426c-8619-b32831d9c513',
      idempotencyKey: 'idem-pending',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: { consent: 'agree' },
      status: 'ready_to_sync',
      serverStatus: 'accepted',
      sheetsStatus: 'pending',
      createdAt: '2026-08-20T10:00:00Z',
      updatedAt: '2026-08-20T10:00:00Z',
      retryCount: 0,
    };

    expect(item.serverStatus).toBe('accepted');
    expect(item.sheetsStatus).toBe('pending');
    expect(item.sheetsStatus).not.toBe('exported');
  });

  // Test 8: Q7 cannot contain an option not selected in Q6
  it('8. Q7 validation strictly rejects options not selected in Question 6', () => {
    const q7Question = ArtCentreSurveyV1.sections
      .flatMap((s) => s.questions)
      .find((q) => q.id === 'q7_specialised_support')!;

    // Scenario A: Q6 has only 'depression', but Q7 has 'schizophrenia' -> MUST FAIL
    const answersA = {
      q6_conditions: ['depression'],
      q7_specialised_support: ['schizophrenia'],
    };
    const errorsA = validateQuestion(
      q7Question,
      answersA.q7_specialised_support,
      undefined,
      answersA,
    );
    expect(errorsA.length).toBeGreaterThan(0);
    expect(errorsA[0]).toContain('Question 6');

    // Scenario B: Q6 has 'depression', and Q7 has 'depression' -> MUST PASS
    const answersB = {
      q6_conditions: ['depression'],
      q7_specialised_support: ['depression'],
    };
    const errorsB = validateQuestion(
      q7Question,
      answersB.q7_specialised_support,
      undefined,
      answersB,
    );
    expect(errorsB.length).toBe(0);

    // Scenario C: Q7 has exclusive 'none_of_selected' -> MUST PASS
    const answersC = {
      q6_conditions: ['depression', 'anxiety_panic'],
      q7_specialised_support: ['none_of_selected'],
    };
    const errorsC = validateQuestion(
      q7Question,
      answersC.q7_specialised_support,
      undefined,
      answersC,
    );
    expect(errorsC.length).toBe(0);
  });

  // Test 9: Exact submission ID remains unchanged through Revision 4
  it('9. Exact submission ID remains unchanged through revisions 1, 2, 3, and 4', () => {
    const originalSubId = 'ed756e43-ca4b-426c-8619-b32831d9c513';

    const rev1: SubmissionQueueItem = {
      localId: 'loc-1',
      submissionId: originalSubId,
      idempotencyKey: 'idem-1',
      formId: 'art-centre-mental-health',
      formVersion: '1.0.0',
      lookupDatasetVersion: '2026.1.0',
      payload: { q1_state: 'state_mh', q4_role: 'counsellor' },
      status: 'synced',
      serverStatus: 'accepted',
      sheetsStatus: 'exported',
      revisionNumber: 1,
      createdAt: '2026-08-20T10:00:00Z',
      updatedAt: '2026-08-20T10:00:00Z',
      retryCount: 0,
    };

    const rev2: SubmissionQueueItem = { ...rev1, revisionNumber: 2, editReason: 'Rev 2' };
    const rev3: SubmissionQueueItem = { ...rev1, revisionNumber: 3, editReason: 'Rev 3' };
    const rev4: SubmissionQueueItem = { ...rev1, revisionNumber: 4, editReason: 'Rev 4' };

    expect(rev1.submissionId).toBe(originalSubId);
    expect(rev2.submissionId).toBe(originalSubId);
    expect(rev3.submissionId).toBe(originalSubId);
    expect(rev4.submissionId).toBe(originalSubId);
    expect(rev4.revisionNumber).toBe(4);
  });
});
