import type { FastifyPluginAsync } from 'fastify';
import { UpdateFollowupRequestSchema } from '@aff/contracts';
import { DatabaseClient } from '../db/client';
import { requireRoles, checkScopeAccess } from '../plugins/auth';
import '../plugins/auth';
import crypto from 'crypto';

export const followUpRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Follow-up Priority Queue (SPM / M&E and Admin Only)
  fastify.get(
    '/api/follow-up/queue',
    {
      preHandler: [fastify.authenticate, requireRoles(['spm_me', 'administrator'])],
    },
    async (request, reply) => {
      const user = request.user!;
      const query = request.query as any;

      const stateFilter = query.state || (user.role !== 'administrator' && user.scopes[0]?.stateCode !== 'all' ? user.scopes[0]?.stateCode : undefined);
      const districtFilter = query.district;

      if (stateFilter && !checkScopeAccess(user, stateFilter, districtFilter)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: 'Cannot access follow-up records outside assigned geographic scope.',
          requestId: request.id,
        };
      }

      // Fetch cases requiring follow-up
      const cases = DatabaseClient.listCases({
        stateCode: stateFilter,
        districtCode: districtFilter,
        followupRequired: true,
      });

      const queueType = query.queueType || 'all'; // 'sputum_pending' | 'diagnosis_pending' | 'treatment_pending' | 'ltfu_review' | 'all'

      const queueItems = cases
        .map((c) => {
          const followUp = DatabaseClient.getFollowUp(c.caseId);
          return {
            caseId: c.caseId,
            uniqueId: c.uniqueId,
            serialNumber: c.serialNumber,
            inmateName: c.inmateName,
            fatherHusbandName: c.fatherHusbandName,
            age: c.age,
            sex: c.sex,
            stateCode: c.stateCode,
            districtCode: c.districtCode,
            screeningDate: c.screeningDate,
            xrayResult: c.xrayResult,
            symptomsCount: c.symptoms10s.length,
            hivStatus: c.hivStatus,
            lifecycleStatus: c.lifecycleStatus,
            recordVersion: c.recordVersion,
            
            // Phase 2 State
            referralDate: followUp?.referralDate,
            referredFacility: followUp?.referredFacility,
            sputumSampleId: followUp?.sputumSampleId,
            sputumCollectionDate: followUp?.sputumCollectionDate,
            testResult: followUp?.testResult,
            tbDiagnosed: followUp?.tbDiagnosed,
            tbDiagnosisDate: followUp?.tbDiagnosisDate,
            tbType: followUp?.tbType,
            attStartDate: followUp?.attStartDate,
            treatmentRegimen: followUp?.treatmentRegimen,
            attCompletionDate: followUp?.attCompletionDate,
            nikshayAbhaId: followUp?.nikshayAbhaId,
            outcomeStatus: followUp?.outcomeStatus,
            outcomeDate: followUp?.outcomeDate,
            updatedAt: followUp?.updatedAt || c.updatedAt,
          };
        })
        .filter((item) => {
          if (queueType === 'sputum_pending') {
            return !item.sputumCollectionDate && !item.outcomeStatus;
          }
          if (queueType === 'diagnosis_pending') {
            return item.sputumCollectionDate && !item.tbDiagnosed && !item.outcomeStatus;
          }
          if (queueType === 'treatment_pending') {
            return item.tbDiagnosed === 'yes' && !item.attStartDate && !item.outcomeStatus;
          }
          if (queueType === 'ltfu_review') {
            return item.outcomeStatus === 'ltfu' || item.outcomeStatus === 'refused';
          }
          return true;
        });

      return {
        queueType,
        totalItems: queueItems.length,
        items: queueItems,
      };
    }
  );

  // 2. Update Follow-up Details (SPM / M&E and Admin Only)
  fastify.patch(
    '/api/follow-up/:caseId',
    {
      preHandler: [fastify.authenticate, requireRoles(['spm_me', 'administrator'])],
    },
    async (request, reply) => {
      const user = request.user!;
      const { caseId } = request.params as { caseId: string };
      const body = { ...(request.body as object), caseId };

      const parseResult = UpdateFollowupRequestSchema.safeParse(body);
      if (!parseResult.success) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'VALIDATION_FAILED',
          message: 'Invalid follow-up update payload.',
          validationErrors: parseResult.error.flatten().fieldErrors,
          requestId: request.id,
        };
      }

      const updateReq = parseResult.data;
      const existingCase = DatabaseClient.getCase(caseId);

      if (!existingCase) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          code: 'CASE_NOT_FOUND',
          message: `Case ${caseId} not found.`,
          requestId: request.id,
        };
      }

      if (!checkScopeAccess(user, existingCase.stateCode, existingCase.districtCode)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: 'Access to this case is restricted by your assigned scope.',
          requestId: request.id,
        };
      }

      // Idempotency Check
      const idempotencyKey = updateReq.idempotencyKey;
      const requestHash = crypto
        .createHash('sha256')
        .update(JSON.stringify(updateReq))
        .digest('hex');

      const cached = DatabaseClient.getIdempotency(idempotencyKey, requestHash);
      if (cached.hit && cached.result) {
        reply.status(cached.result.status);
        return cached.result.body;
      }
      if (cached.conflict) {
        reply.status(409);
        return {
          statusCode: 409,
          error: 'Conflict',
          code: 'IDEMPOTENCY_KEY_REUSED',
          message: 'Idempotency key was previously used with a different payload.',
          requestId: request.id,
        };
      }

      // Execute Follow-up update with optimistic locking
      const result = DatabaseClient.updateFollowup(updateReq, {
        id: user.userId,
        displayName: user.name,
        role: user.role,
      });

      if (result.conflict) {
        reply.status(409);
        return {
          statusCode: 409,
          error: 'Conflict',
          code: 'RECORD_VERSION_CONFLICT',
          message: 'This follow-up record has been updated by another user. Please refresh and review latest changes.',
          currentRecordVersion: result.caseRecord?.recordVersion,
          submittedRecordVersion: updateReq.recordVersion,
          requestId: request.id,
        };
      }

      const responseBody = {
        caseId,
        recordVersion: result.caseRecord?.recordVersion,
        lifecycleStatus: result.caseRecord?.lifecycleStatus,
        currentPhase: result.caseRecord?.currentPhase,
        updatedAt: result.currentRecord?.updatedAt,
        message: 'Follow-up details updated successfully and queued for sync.',
      };

      DatabaseClient.saveIdempotency(idempotencyKey, requestHash, 200, responseBody);

      return responseBody;
    }
  );
};
