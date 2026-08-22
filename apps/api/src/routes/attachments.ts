import type { FastifyPluginAsync } from 'fastify';
import { AttachmentUploadIntentRequestSchema } from '@aff/contracts';
import { DatabaseClient } from '../db/client';
import { checkScopeAccess } from '../plugins/auth';

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/dicom',
  'image/jpeg',
  'image/png',
];

const MAX_FILE_SIZE_BYTES = 30 * 1024 * 1024; // 30MB

export const attachmentRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Create Attachment Upload Intent
  fastify.post(
    '/api/cases/:caseId/attachments/intent',
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const user = request.user!;
      const { caseId } = request.params as { caseId: string };

      const parseResult = AttachmentUploadIntentRequestSchema.safeParse(request.body);
      if (!parseResult.success) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'VALIDATION_FAILED',
          message: 'Invalid attachment upload intent request.',
          validationErrors: parseResult.error.flatten().fieldErrors,
          requestId: request.id,
        };
      }

      const reqData = parseResult.data;

      // Validate Case Exists & User has scope
      const caseRecord = DatabaseClient.getCase(caseId);
      if (!caseRecord) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          code: 'CASE_NOT_FOUND',
          message: `Case ${caseId} not found.`,
          requestId: request.id,
        };
      }

      if (!checkScopeAccess(user, caseRecord.stateCode, caseRecord.districtCode)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: 'Access to this case is restricted by assigned scope.',
          requestId: request.id,
        };
      }

      // Validate MIME type
      if (!ALLOWED_MIME_TYPES.includes(reqData.mimeType.toLowerCase())) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'INVALID_FILE_TYPE',
          message: `File type '${reqData.mimeType}' is not permitted. Allowed: ${ALLOWED_MIME_TYPES.join(', ')}`,
          requestId: request.id,
        };
      }

      // Validate file size limit
      if (reqData.fileSizeBytes > MAX_FILE_SIZE_BYTES) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'FILE_TOO_LARGE',
          message: `File size ${reqData.fileSizeBytes} bytes exceeds maximum limit of 30MB.`,
          requestId: request.id,
        };
      }

      const attachmentId = crypto.randomUUID();
      const storageKey = `cases/${caseRecord.stateCode}/${caseId}/${attachmentId}.${reqData.fileType.toLowerCase()}`;
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString(); // 15 min SAS URL

      // Secure upload intent response (Mock signed URL for local/Azure Blob Storage)
      reply.status(201);
      return {
        attachmentId,
        uploadUrl: `https://mockstorage.blob.core.windows.net/tb-evidence/${storageKey}?sig=mock_token_sas`,
        storageKey,
        expiresAt,
      };
    }
  );
};
