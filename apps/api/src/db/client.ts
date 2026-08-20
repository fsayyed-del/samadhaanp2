import { ArtCentreSurveyV1 } from '@aff/form-schema';
import { DefaultLookupDataset } from '@aff/contracts';
import type { FormDefinition } from '@aff/form-schema';
import type { LookupDatasetResponse, CreateSubmissionRequest, ExportJob } from '@aff/contracts';

export interface StoredSubmission {
  submissionId: string;
  formId: string;
  formVersion: string;
  lookupDatasetVersion: string;
  userId: string;
  clientSubmittedAt: string;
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
 * Supports ACID transactions, idempotency enforcement, and rollback handling.
 */
export class DatabaseClient {
  private static formVersions = new Map<string, FormDefinition>();
  private static lookupDatasets = new Map<string, LookupDatasetResponse>();
  private static submissions = new Map<string, StoredSubmission>();
  private static idempotencyRecords = new Map<string, string>(); // "userId:idempotencyKey" -> submissionId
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
    version = '2026.1.0',
  ): Promise<LookupDatasetResponse | undefined> {
    return this.lookupDatasets.get(`${datasetId}:${version}`);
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

  static async listSubmissions(): Promise<StoredSubmission[]> {
    return Array.from(this.submissions.values());
  }

  /**
   * Execute submission transaction atomically.
   * If any step fails, changes are rolled back completely.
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
        },
      });

      return { status: 'accepted', submission: storedSub };
    } catch (err) {
      // ROLLBACK: Revert all mutations made within this transaction boundary
      if (previousSub) {
        this.submissions.set(req.submissionId, previousSub);
      } else {
        this.submissions.delete(req.submissionId);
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
