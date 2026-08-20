import { ArtCentreSurveyV1 } from '@aff/form-schema';
import { DefaultLookupDataset } from '@aff/contracts';
import type { FormDefinition } from '@aff/form-schema';
import type {
  LookupDatasetResponse,
  CreateSubmissionRequest,
  AmendSubmissionRequest,
  ExportJob,
} from '@aff/contracts';

export interface StoredSubmission {
  submissionId: string;
  formId: string;
  formVersion: string;
  lookupDatasetVersion: string;
  userId: string;
  clientSubmittedAt: string;
  serverAcceptedAt: string;
  currentRevisionNumber: number;
  lastEditedAt?: string;
  lastEditReason?: string;
  lastEditedBy?: string;
  answers: Record<string, any>;
  otherSpecifyValues: Record<string, string>;
  deviceMetadata?: Record<string, any>;
}

export interface StoredSubmissionRevision {
  revisionId: string;
  submissionId: string;
  revisionNumber: number;
  userId: string;
  editReason: string;
  clientEditedAt: string;
  serverAcceptedAt: string;
  answers: Record<string, any>;
  otherSpecifyValues: Record<string, string>;
  deviceMetadata?: Record<string, any>;
}

export interface StoredAuditEvent {
  auditEventId: string;
  occurredAt: string;
  actorType: string;
  actorId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  result: string;
  requestId?: string;
  metadata?: Record<string, any>;
}

/**
 * Transactional Storage Layer for Fastify API Server
 * Supports ACID transactions, idempotency enforcement, revision tracking, and rollback handling.
 */
export class DatabaseClient {
  private static formVersions = new Map<string, FormDefinition>();
  private static lookupDatasets = new Map<string, LookupDatasetResponse>();
  private static submissions = new Map<string, StoredSubmission>();
  private static revisions = new Map<string, StoredSubmissionRevision[]>(); // submissionId -> revisions
  private static idempotencyRecords = new Map<string, string>(); // "userId:idempotencyKey" -> submissionId or revisionKey
  private static exportJobs = new Map<string, ExportJob>();
  private static auditEvents: StoredAuditEvent[] = [];

  // Testing hooks for transaction rollback validation
  public static simulateWriteFailure = false;

  static {
    // Seed initial published form definition
    this.formVersions.set(
      `${ArtCentreSurveyV1.formId}:${ArtCentreSurveyV1.version}`,
      ArtCentreSurveyV1,
    );

    // Seed initial published lookup dataset
    this.lookupDatasets.set(
      `${DefaultLookupDataset.datasetId}:${DefaultLookupDataset.version}`,
      DefaultLookupDataset,
    );
  }

  // --- Reset & Test Helpers ---
  static setSimulateWriteFailure(val: boolean): void {
    this.simulateWriteFailure = val;
  }

  static resetForTesting(): void {
    this.submissions.clear();
    this.revisions.clear();
    this.idempotencyRecords.clear();
    this.exportJobs.clear();
    this.auditEvents = [];
    this.simulateWriteFailure = false;
  }

  static resetTestData(): void {
    this.resetForTesting();
  }

  static getSubmissions(): StoredSubmission[] {
    return Array.from(this.submissions.values());
  }

  static getExportJobs(): ExportJob[] {
    return Array.from(this.exportJobs.values());
  }

  // --- Health and Connectivity Verification ---
  static async checkDatabaseConnectivity(): Promise<{ ok: boolean; latencyMs: number; error?: string }> {
    const start = Date.now();
    try {
      if (this.simulateWriteFailure) {
        throw new Error('Database pool connectivity check failed (SIMULATED_FAILURE)');
      }
      const formCount = this.formVersions.size;
      return { ok: true, latencyMs: Date.now() - start };
    } catch (err: any) {
      return { ok: false, latencyMs: Date.now() - start, error: err.message };
    }
  }

  // --- Form Definitions ---
  static async getFormVersion(formId: string, version: string): Promise<FormDefinition | undefined> {
    return this.formVersions.get(`${formId}:${version}`);
  }

  static async listPublishedForms(): Promise<Array<{ formId: string; version: string; title: string }>> {
    return Array.from(this.formVersions.values()).map((f) => ({
      formId: f.formId,
      version: f.version,
      title: f.title,
    }));
  }

  static async publishFormVersion(form: FormDefinition): Promise<void> {
    this.formVersions.set(`${form.formId}:${form.version}`, form);
  }

  // --- Lookup Datasets ---
  static async getLookupDataset(
    datasetId = 'art-centres-national',
    version?: string,
  ): Promise<LookupDatasetResponse | undefined> {
    if (version) {
      return this.lookupDatasets.get(`${datasetId}:${version}`);
    }
    for (const [, ds] of this.lookupDatasets.entries()) {
      if (ds.datasetId === datasetId) {
        return ds;
      }
    }
    return (
      this.lookupDatasets.get(`${DefaultLookupDataset.datasetId}:${DefaultLookupDataset.version}`) ||
      DefaultLookupDataset
    );
  }

  static async publishLookupDataset(data: LookupDatasetResponse): Promise<void> {
    this.lookupDatasets.set(`${data.datasetId}:${data.version}`, data);
  }

  // --- Idempotency & Submissions ---
  static async getIdempotencyRecord(userId: string, idempotencyKey: string): Promise<string | undefined> {
    return this.idempotencyRecords.get(`${userId}:${idempotencyKey}`);
  }

  static async getSubmission(submissionId: string): Promise<StoredSubmission | undefined> {
    return this.submissions.get(submissionId);
  }

  static async getRevisions(submissionId: string): Promise<StoredSubmissionRevision[]> {
    return this.revisions.get(submissionId) || [];
  }

  static async listSubmissions(): Promise<StoredSubmission[]> {
    return Array.from(this.submissions.values());
  }

  /**
   * Execute initial submission transaction atomically.
   */
  static async executeSubmissionTransaction(
    userId: string,
    req: CreateSubmissionRequest,
    requestId?: string,
  ): Promise<{
    status: 'accepted' | 'duplicate';
    submission: StoredSubmission;
  }> {
    const idempotencyIndexKey = `${userId}:${req.idempotencyKey}`;

    // 1. Check idempotency record
    const existingSubmissionId = this.idempotencyRecords.get(idempotencyIndexKey);
    if (existingSubmissionId) {
      const existing = this.submissions.get(existingSubmissionId);
      if (existing) {
        return { status: 'duplicate', submission: existing };
      }
    }

    // 2. Also verify submissionId is not duplicated
    if (this.submissions.has(req.submissionId)) {
      const existing = this.submissions.get(req.submissionId)!;
      return { status: 'duplicate', submission: existing };
    }

    const now = new Date().toISOString();

    const storedSub: StoredSubmission = {
      submissionId: req.submissionId,
      formId: req.formId,
      formVersion: req.formVersion,
      lookupDatasetVersion: req.lookupDatasetVersion,
      userId,
      clientSubmittedAt: req.clientSubmittedAt,
      serverAcceptedAt: now,
      currentRevisionNumber: 1,
      answers: req.answers,
      otherSpecifyValues: req.otherSpecifyValues || {},
      deviceMetadata: req.deviceMetadata,
    };

    const initialRevision: StoredSubmissionRevision = {
      revisionId: crypto.randomUUID(),
      submissionId: req.submissionId,
      revisionNumber: 1,
      userId,
      editReason: 'Initial submission',
      clientEditedAt: req.clientSubmittedAt,
      serverAcceptedAt: now,
      answers: req.answers,
      otherSpecifyValues: req.otherSpecifyValues || {},
      deviceMetadata: req.deviceMetadata,
    };

    const exportJob: ExportJob = {
      jobId: crypto.randomUUID(),
      submissionId: req.submissionId,
      status: 'pending',
      attempts: 0,
      maxAttempts: 10,
      lastAttemptAt: null,
      nextRetryAt: now,
      errorMessage: null,
      createdAt: now,
      updatedAt: now,
    };

    // --- TRANSACTION BOUNDARY ---
    const previousSub = this.submissions.get(req.submissionId);
    const previousIdem = this.idempotencyRecords.get(idempotencyIndexKey);
    const previousJob = this.exportJobs.get(exportJob.jobId);
    const prevAuditLength = this.auditEvents.length;

    try {
      // Step A: Write submission & answers
      this.submissions.set(req.submissionId, storedSub);
      this.revisions.set(req.submissionId, [initialRevision]);

      // Step B: Simulate mid-transaction DB exception if testing rollback
      if (this.simulateWriteFailure) {
        throw new Error('Database transaction write error: Disk or constraint failure');
      }

      // Step C: Write idempotency record
      this.idempotencyRecords.set(idempotencyIndexKey, req.submissionId);

      // Step D: Write transactional outbox export job
      this.exportJobs.set(exportJob.jobId, exportJob);

      // Step E: Write audit event
      this.auditEvents.push({
        auditEventId: crypto.randomUUID(),
        occurredAt: now,
        actorType: 'user',
        actorId: userId,
        action: 'submission_accepted',
        resourceType: 'submission',
        resourceId: req.submissionId,
        result: 'success',
        requestId,
        metadata: {
          formId: req.formId,
          formVersion: req.formVersion,
          lookupDatasetVersion: req.lookupDatasetVersion,
          revisionNumber: 1,
        },
      });

      return { status: 'accepted', submission: storedSub };
    } catch (err) {
      // ROLLBACK: Revert all mutations made within this transaction boundary
      if (previousSub) {
        this.submissions.set(req.submissionId, previousSub);
      } else {
        this.submissions.delete(req.submissionId);
        this.revisions.delete(req.submissionId);
      }

      if (previousIdem) {
        this.idempotencyRecords.set(idempotencyIndexKey, previousIdem);
      } else {
        this.idempotencyRecords.delete(idempotencyIndexKey);
      }

      if (previousJob) {
        this.exportJobs.set(exportJob.jobId, previousJob);
      } else {
        this.exportJobs.delete(exportJob.jobId);
      }

      this.auditEvents.length = prevAuditLength;
      throw err;
    }
  }

  /**
   * Execute amendment / revision transaction atomically.
   * Enforces RBAC permissions, creates revision row, updates submission record,
   * writes audit log, and queues export job update.
   */
  static async executeAmendmentTransaction(
    userId: string,
    userRole: string,
    submissionId: string,
    req: AmendSubmissionRequest,
    requestId?: string,
  ): Promise<{
    status: 'amended' | 'duplicate';
    submission: StoredSubmission;
    revisionNumber: number;
  }> {
    const existing = this.submissions.get(submissionId);
    if (!existing) {
      throw new Error(`NOT_FOUND: Submission with ID "${submissionId}" was not found.`);
    }

    // Access Control: Enumerator can edit ONLY their own submissions. Supervisor/Admin can edit any.
    if (userRole === 'enumerator' && existing.userId !== userId) {
      throw new Error('FORBIDDEN: Enumerators may only edit their own submissions.');
    }

    const idempotencyIndexKey = `${userId}:${req.idempotencyKey}`;
    const existingIdemRecord = this.idempotencyRecords.get(idempotencyIndexKey);
    if (existingIdemRecord) {
      return {
        status: 'duplicate',
        submission: existing,
        revisionNumber: existing.currentRevisionNumber,
      };
    }

    const now = new Date().toISOString();
    const prevRevisionNumber = existing.currentRevisionNumber || 1;
    const newRevisionNumber = prevRevisionNumber + 1;

    const newRevision: StoredSubmissionRevision = {
      revisionId: crypto.randomUUID(),
      submissionId,
      revisionNumber: newRevisionNumber,
      userId,
      editReason: req.editReason,
      clientEditedAt: req.clientEditedAt,
      serverAcceptedAt: now,
      answers: req.answers,
      otherSpecifyValues: req.otherSpecifyValues || {},
      deviceMetadata: req.deviceMetadata,
    };

    const updatedSub: StoredSubmission = {
      ...existing,
      currentRevisionNumber: newRevisionNumber,
      lastEditedAt: now,
      lastEditReason: req.editReason,
      lastEditedBy: userId,
      answers: req.answers,
      otherSpecifyValues: req.otherSpecifyValues || {},
      deviceMetadata: req.deviceMetadata || existing.deviceMetadata,
    };

    // State backups for atomic rollback
    const prevSubBackup = { ...existing };
    const prevRevisionsBackup = [...(this.revisions.get(submissionId) || [])];
    const prevAuditLength = this.auditEvents.length;

    try {
      // Step 1: Update main submission record
      this.submissions.set(submissionId, updatedSub);

      // Step 2: Append new revision row
      const revList = this.revisions.get(submissionId) || [];
      revList.push(newRevision);
      this.revisions.set(submissionId, revList);

      // Step 3: Record revision idempotency key
      this.idempotencyRecords.set(idempotencyIndexKey, `${submissionId}:rev:${newRevisionNumber}`);

      // Step 4: Queue / update export job for Google Sheets worker
      let exportJob = Array.from(this.exportJobs.values()).find((j) => j.submissionId === submissionId);
      if (exportJob) {
        exportJob.status = 'pending';
        exportJob.nextRetryAt = now;
        exportJob.updatedAt = now;
      } else {
        exportJob = {
          jobId: crypto.randomUUID(),
          submissionId,
          status: 'pending',
          attempts: 0,
          maxAttempts: 10,
          lastAttemptAt: null,
          nextRetryAt: now,
          errorMessage: null,
          createdAt: now,
          updatedAt: now,
        };
        this.exportJobs.set(exportJob.jobId, exportJob);
      }

      // Step 5: Write immutable audit event: submission_amended
      this.auditEvents.push({
        auditEventId: crypto.randomUUID(),
        occurredAt: now,
        actorType: 'user',
        actorId: userId,
        action: 'submission_amended',
        resourceType: 'submission',
        resourceId: submissionId,
        result: 'success',
        requestId,
        metadata: {
          previousRevision: prevRevisionNumber,
          newRevision: newRevisionNumber,
          editReason: req.editReason,
          actorRole: userRole,
        },
      });

      return {
        status: 'amended',
        submission: updatedSub,
        revisionNumber: newRevisionNumber,
      };
    } catch (err) {
      // ROLLBACK
      this.submissions.set(submissionId, prevSubBackup);
      this.revisions.set(submissionId, prevRevisionsBackup);
      this.idempotencyRecords.delete(idempotencyIndexKey);
      this.auditEvents.length = prevAuditLength;
      throw err;
    }
  }

  // --- Export Outbox Jobs ---
  static async getExportJobBySubmissionId(submissionId: string): Promise<ExportJob | undefined> {
    return Array.from(this.exportJobs.values()).find((j) => j.submissionId === submissionId);
  }

  static async listExportJobs(): Promise<ExportJob[]> {
    return Array.from(this.exportJobs.values());
  }

  static async retryExportJob(jobId: string): Promise<ExportJob | undefined> {
    const job = this.exportJobs.get(jobId);
    if (!job) return undefined;

    job.status = 'pending';
    job.nextRetryAt = new Date().toISOString();
    job.updatedAt = new Date().toISOString();
    return job;
  }

  static async listAuditEvents(): Promise<StoredAuditEvent[]> {
    return this.auditEvents;
  }
}
