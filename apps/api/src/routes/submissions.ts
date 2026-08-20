import type { FastifyPluginAsync } from 'fastify';
import { CreateSubmissionRequestSchema, AmendSubmissionRequestSchema } from '@aff/contracts';
import { DatabaseClient } from '../db/client';
import { validateForm } from '@aff/form-schema';
import type { SubmissionResponse, SubmissionDetailResponse } from '@aff/contracts';

export const submissionRoutes: FastifyPluginAsync = async (fastify) => {
  // Idempotent Canonical Submission Endpoint (Protected with Entra ID Auth)
  fastify.post<{ Body: unknown }>(
    '/v1/submissions',
    {
      preHandler: (fastify as any).authenticate,
    },
    async (request, reply) => {
      // 1. Validate payload schema
      const parseResult = CreateSubmissionRequestSchema.safeParse(request.body);
      if (!parseResult.success) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          message: 'Invalid submission payload schema.',
          validationErrors: parseResult.error.flatten().fieldErrors,
          requestId: request.id,
        };
      }

      const payload = parseResult.data;
      const userId =
        request.user?.userId || (request.headers['x-user-id'] as string) || 'default-enumerator';

      // 2. Fetch published form version
      const formDef = await DatabaseClient.getFormVersion(payload.formId, payload.formVersion);
      if (!formDef) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          message: `Form version ${payload.formId}:${payload.formVersion} is not recognized or published.`,
          requestId: request.id,
        };
      }

      // 3. Server-side validation against authoritative form rules
      const validationErrors = validateForm(
        formDef.sections,
        payload.answers,
        payload.otherSpecifyValues,
      );

      if (validationErrors.size > 0) {
        const errorMap: Record<string, string[]> = {};
        for (const [qId, errs] of validationErrors.entries()) {
          errorMap[qId] = errs;
        }
        reply.status(422);
        return {
          statusCode: 422,
          error: 'Unprocessable Entity',
          message: 'Server validation failed on required questionnaire rules.',
          validationErrors: errorMap,
          requestId: request.id,
        };
      }

      // 4. Execute atomic database transaction
      try {
        const txResult = await DatabaseClient.executeSubmissionTransaction(
          userId,
          payload,
          request.id,
        );

        const responseData: SubmissionResponse = {
          submissionId: txResult.submission.submissionId,
          idempotencyKey: payload.idempotencyKey,
          status: txResult.status,
          canonicalAcceptedAt: txResult.submission.serverAcceptedAt,
          revisionNumber: txResult.submission.currentRevisionNumber || 1,
          exportStatus: 'pending',
          message:
            txResult.status === 'duplicate'
              ? 'Duplicate submission detected by Idempotency-Key. Returning canonical accepted submission.'
              : 'Submission accepted and recorded canonically in PostgreSQL.',
        };

        reply.status(txResult.status === 'duplicate' ? 200 : 201);
        return responseData;
      } catch (err: any) {
        reply.status(500);
        return {
          statusCode: 500,
          error: 'Internal Server Error',
          message: `Submission transaction failed and was rolled back: ${err.message}`,
          requestId: request.id,
        };
      }
    },
  );

  // Idempotent Submission Amendment / Revision Endpoint
  const handleAmendment = async (request: any, reply: any) => {
    const { id } = request.params;
    const parseResult = AmendSubmissionRequestSchema.safeParse(request.body);
    if (!parseResult.success) {
      reply.status(400);
      return {
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid amendment payload schema: reason for edit is required (min 3 chars).',
        validationErrors: parseResult.error.flatten().fieldErrors,
        requestId: request.id,
      };
    }

    const payload = parseResult.data;
    const userId =
      request.user?.userId || (request.headers['x-user-id'] as string) || 'default-enumerator';
    const userRole =
      request.user?.roles?.[0] || (request.headers['x-user-role'] as string) || 'enumerator';

    // Verify submission exists
    const existing = await DatabaseClient.getSubmission(id);
    if (!existing) {
      reply.status(404);
      return {
        statusCode: 404,
        error: 'Not Found',
        message: `Submission with ID "${id}" was not found.`,
        requestId: request.id,
      };
    }

    // Validate form against form definition
    const formDef = await DatabaseClient.getFormVersion(existing.formId, existing.formVersion);
    if (formDef) {
      const validationErrors = validateForm(
        formDef.sections,
        payload.answers,
        payload.otherSpecifyValues,
      );
      if (validationErrors.size > 0) {
        const errorMap: Record<string, string[]> = {};
        for (const [qId, errs] of validationErrors.entries()) {
          errorMap[qId] = errs;
        }
        reply.status(422);
        return {
          statusCode: 422,
          error: 'Unprocessable Entity',
          message: 'Server validation failed on required questionnaire rules.',
          validationErrors: errorMap,
          requestId: request.id,
        };
      }
    }

    // Execute atomic amendment transaction
    try {
      const txResult = await DatabaseClient.executeAmendmentTransaction(
        userId,
        userRole,
        id,
        payload,
        request.id,
      );

      const responseData: SubmissionResponse = {
        submissionId: txResult.submission.submissionId,
        idempotencyKey: payload.idempotencyKey,
        status: txResult.status === 'duplicate' ? 'duplicate' : 'amended',
        canonicalAcceptedAt: txResult.submission.serverAcceptedAt,
        revisionNumber: txResult.revisionNumber,
        exportStatus: 'pending',
        message:
          txResult.status === 'duplicate'
            ? 'Duplicate amendment detected by Idempotency-Key. Returning existing revision.'
            : `Submission amendment (Revision ${txResult.revisionNumber}) successfully saved.`,
      };

      reply.status(200);
      return responseData;
    } catch (err: any) {
      if (err.message.includes('FORBIDDEN')) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          message: 'Enumerators may only edit their own submissions.',
          requestId: request.id,
        };
      }

      reply.status(500);
      return {
        statusCode: 500,
        error: 'Internal Server Error',
        message: `Amendment transaction failed: ${err.message}`,
        requestId: request.id,
      };
    }
  };

  fastify.put<{ Params: { id: string }; Body: unknown }>(
    '/v1/submissions/:id/revisions',
    {
      preHandler: (fastify as any).authenticate,
    },
    handleAmendment,
  );

  fastify.post<{ Params: { id: string }; Body: unknown }>(
    '/v1/submissions/:id/revisions',
    {
      preHandler: (fastify as any).authenticate,
    },
    handleAmendment,
  );

  fastify.post<{ Params: { id: string }; Body: unknown }>(
    '/v1/submissions/:id/amend',
    {
      preHandler: (fastify as any).authenticate,
    },
    handleAmendment,
  );

  fastify.put<{ Params: { id: string }; Body: unknown }>(
    '/v1/submissions/:id',
    {
      preHandler: (fastify as any).authenticate,
    },
    handleAmendment,
  );

  // Get Submission Details & Export Status
  fastify.get<{ Params: { id: string } }>(
    '/v1/submissions/:id',
    async (request, reply) => {
      const { id } = request.params;
      const submission = await DatabaseClient.getSubmission(id);

      if (!submission) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          message: `Submission with ID "${id}" was not found.`,
          requestId: request.id,
        };
      }

      const exportJob = await DatabaseClient.getExportJobBySubmissionId(id);

      const response: SubmissionDetailResponse = {
        submissionId: submission.submissionId,
        formId: submission.formId,
        formVersion: submission.formVersion,
        lookupDatasetVersion: submission.lookupDatasetVersion,
        answers: submission.answers,
        otherSpecifyValues: submission.otherSpecifyValues,
        submittedBy: submission.userId,
        clientSubmittedAt: submission.clientSubmittedAt,
        serverAcceptedAt: submission.serverAcceptedAt,
        revisionNumber: submission.currentRevisionNumber || 1,
        lastEditedAt: submission.lastEditedAt,
        lastEditReason: submission.lastEditReason,
        exportStatus: (exportJob?.status as any) || 'pending',
        exportAttempts: exportJob?.attempts || 0,
        lastExportError: exportJob?.errorMessage,
      };

      return response;
    },
  );
};
