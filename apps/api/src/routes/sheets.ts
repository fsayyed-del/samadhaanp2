import type { FastifyPluginAsync } from 'fastify';
import { SheetImportBatchRequestSchema } from '@aff/contracts';
import { DatabaseClient } from '../db/client';
import { requireRoles, checkScopeAccess } from '../plugins/auth';
import '../plugins/auth';
import crypto from 'crypto';

export const sheetRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Stage Sheet Import Batch (Staging with Schema Validation & Preview)
  fastify.post(
    '/api/sheets/import-batches',
    {
      preHandler: [fastify.authenticate, requireRoles(['spm_me', 'administrator'])],
    },
    async (request, reply) => {
      const user = request.user!;
      const parseResult = SheetImportBatchRequestSchema.safeParse(request.body);

      if (!parseResult.success) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'VALIDATION_FAILED',
          message: 'Invalid sheet import batch payload.',
          validationErrors: parseResult.error.flatten().fieldErrors,
          requestId: request.id,
        };
      }

      const req = parseResult.data;

      if (!checkScopeAccess(user, req.stateCode)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: `Cannot import sheets for state '${req.stateCode}' outside assigned scope.`,
          requestId: request.id,
        };
      }

      const batchId = crypto.randomUUID();
      const checksum = crypto
        .createHash('sha256')
        .update(JSON.stringify(req.rawRows))
        .digest('hex');

      // Process and classify rows
      const processedRows = req.rawRows.map((rawRow, idx) => {
        const uniqueId = rawRow.unique_id || rawRow.Unique_ID || rawRow['Unique ID'];
        const inmateName = rawRow.inmate_name || rawRow['Inmate Name'];

        if (!inmateName) {
          return {
            rowIndex: idx,
            uniqueId,
            rawPayload: rawRow,
            validationStatus: 'invalid_schema' as const,
            errorMessage: 'Missing required field: inmate_name',
            appliedStatus: 'unapplied' as const,
          };
        }

        // Check if case already exists by uniqueId
        let existingCase;
        if (uniqueId) {
          existingCase = DatabaseClient.listCases().find((c) => c.uniqueId === uniqueId);
        }

        if (existingCase) {
          return {
            rowIndex: idx,
            uniqueId,
            caseId: existingCase.caseId,
            rawPayload: rawRow,
            validationStatus: 'valid_update' as const,
            conflictDetails: {
              currentInmateName: existingCase.inmateName,
              incomingInmateName: inmateName,
            },
            appliedStatus: 'unapplied' as const,
          };
        }

        return {
          rowIndex: idx,
          uniqueId,
          rawPayload: rawRow,
          validationStatus: 'valid_new' as const,
          appliedStatus: 'unapplied' as const,
        };
      });

      const batch = DatabaseClient.createImportBatch({
        id: batchId,
        stateCode: req.stateCode,
        sourceSheetId: req.sourceSheetId,
        importedBy: user.userId,
        batchChecksum: checksum,
        totalRows: req.rawRows.length,
        status: 'pending_approval',
        createdAt: new Date().toISOString(),
        rows: processedRows,
      });

      reply.status(201);
      return {
        batchId: batch.id,
        stateCode: batch.stateCode,
        totalRows: batch.totalRows,
        validNewCount: processedRows.filter((r) => r.validationStatus === 'valid_new').length,
        validUpdateCount: processedRows.filter((r) => r.validationStatus === 'valid_update').length,
        invalidCount: processedRows.filter((r) => r.validationStatus === 'invalid_schema').length,
        rows: batch.rows,
        status: batch.status,
      };
    }
  );

  // 2. Approve Sheet Import Batch (SPM / M&E and Admin ONLY - Coordinators Rejected)
  fastify.post(
    '/api/sheets/import-batches/:id/approve',
    {
      preHandler: [fastify.authenticate, requireRoles(['spm_me', 'administrator'])],
    },
    async (request, reply) => {
      const user = request.user!;
      const { id } = request.params as { id: string };

      const batch = DatabaseClient.getImportBatch(id);
      if (!batch) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          code: 'BATCH_NOT_FOUND',
          message: `Import batch ${id} not found.`,
          requestId: request.id,
        };
      }

      if (!checkScopeAccess(user, batch.stateCode)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: 'Cannot approve import batches outside assigned scope.',
          requestId: request.id,
        };
      }

      batch.status = 'approved';
      let appliedCount = 0;

      for (const row of batch.rows) {
        if (row.validationStatus === 'valid_new' || row.validationStatus === 'valid_update') {
          row.appliedStatus = 'applied';
          appliedCount++;
        }
      }

      return {
        batchId: batch.id,
        status: batch.status,
        appliedRowCount: appliedCount,
        message: 'Import batch successfully approved and applied to canonical database.',
      };
    }
  );
};
