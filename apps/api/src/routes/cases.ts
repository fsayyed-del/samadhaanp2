import type { FastifyPluginAsync } from 'fastify';
import { CreateCaseRequestSchema } from '@aff/contracts';
import { DatabaseClient } from '../db/client';
import { requireRoles, checkScopeAccess } from '../plugins/auth';
import '../plugins/auth';
import crypto from 'crypto';

export const caseRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Create Case (Phase 1 Screening Entry - Coordinator & Admin)
  fastify.post(
    '/api/cases',
    {
      preHandler: [fastify.authenticate, requireRoles(['coordinator', 'administrator'])],
    },
    async (request, reply) => {
      const user = request.user!;
      const parseResult = CreateCaseRequestSchema.safeParse(request.body);

      if (!parseResult.success) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'VALIDATION_FAILED',
          message: 'Invalid screening case payload.',
          validationErrors: parseResult.error.flatten().fieldErrors,
          requestId: request.id,
        };
      }

      const caseReq = parseResult.data;
      const payload = caseReq.payload;

      // Scope Check
      if (!checkScopeAccess(user, payload.screening_state, payload.screening_district)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: `You do not have permission to submit records for state: ${payload.screening_state}.`,
          requestId: request.id,
        };
      }

      // Idempotency Check
      const idempotencyKey = caseReq.idempotencyKey;
      const requestHash = crypto
        .createHash('sha256')
        .update(JSON.stringify(caseReq.payload))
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

      // Execute canonical insertion
      const { caseRecord } = DatabaseClient.createCase(caseReq, {
        id: user.userId,
        displayName: user.name,
        role: user.role,
      });

      const responseBody = {
        caseId: caseRecord.caseId,
        uniqueId: caseRecord.uniqueId,
        recordVersion: caseRecord.recordVersion,
        lifecycleStatus: caseRecord.lifecycleStatus,
        currentPhase: caseRecord.currentPhase,
        followupRequired: caseRecord.followupRequired,
        createdAt: caseRecord.createdAt,
        message: 'Screening case recorded securely and queued for sync.',
      };

      DatabaseClient.saveIdempotency(idempotencyKey, requestHash, 201, responseBody);

      reply.status(201);
      return responseBody;
    }
  );

  // 2. List Cases (Scoped - Coordinator, SPM/M&E, Admin, Viewer)
  fastify.get(
    '/api/cases',
    {
      preHandler: [fastify.authenticate],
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
          message: 'Cannot access cases outside assigned geographic scope.',
          requestId: request.id,
        };
      }

      const cases = DatabaseClient.listCases({
        stateCode: stateFilter,
        districtCode: districtFilter,
        phase: query.phase,
        followupRequired: query.followupRequired !== undefined ? query.followupRequired === 'true' : undefined,
      });

      return {
        cases: cases.map((c) => ({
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
          followupRequired: c.followupRequired,
          lifecycleStatus: c.lifecycleStatus,
          currentPhase: c.currentPhase,
          recordVersion: c.recordVersion,
          createdAt: c.createdAt,
          updatedAt: c.updatedAt,
        })),
        totalCount: cases.length,
      };
    }
  );

  // 3. Get Case Detail (Scoped)
  fastify.get(
    '/api/cases/:caseId',
    {
      preHandler: [fastify.authenticate],
    },
    async (request, reply) => {
      const user = request.user!;
      const { caseId } = request.params as { caseId: string };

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
          message: 'Access to this case is restricted by your assigned scope.',
          requestId: request.id,
        };
      }

      const followUp = DatabaseClient.getFollowUp(caseId);
      const revisions = DatabaseClient.getRevisions(caseId);

      return {
        case: {
          caseId: caseRecord.caseId,
          uniqueId: caseRecord.uniqueId,
          serialNumber: caseRecord.serialNumber,
          inmateName: caseRecord.inmateName,
          fatherHusbandName: caseRecord.fatherHusbandName,
          age: caseRecord.age,
          sex: caseRecord.sex,
          stateCode: caseRecord.stateCode,
          districtCode: caseRecord.districtCode,
          facilityCode: caseRecord.screeningSessionId || 'FAC',
          screeningDate: caseRecord.screeningDate,
          xrayResult: caseRecord.xrayResult,
          symptomsCount: caseRecord.symptoms10s.length,
          hivStatus: caseRecord.hivStatus,
          followupRequired: caseRecord.followupRequired,
          lifecycleStatus: caseRecord.lifecycleStatus,
          currentPhase: caseRecord.currentPhase,
          recordVersion: caseRecord.recordVersion,
          tbDiagnosed: followUp?.tbDiagnosed,
          attStartDate: followUp?.attStartDate,
          outcomeStatus: followUp?.outcomeStatus,
          createdAt: caseRecord.createdAt,
          updatedAt: caseRecord.updatedAt,
        },
        phase1: {
          consent_obtained: caseRecord.consentObtained,
          Serial_Number: caseRecord.serialNumber,
          staff_name: caseRecord.staffName,
          screening_state: caseRecord.stateCode,
          screening_district: caseRecord.districtCode,
          screening_district_other: caseRecord.addressDistrictOther,
          facility_code: 'CJ',
          facility_type: 'prison',
          screening_date: caseRecord.screeningDate,
          unique_id: caseRecord.uniqueId,
          inmate_name: caseRecord.inmateName,
          inmate_type: caseRecord.inmateType,
          inmate_type_other: caseRecord.inmateTypeOther,
          father_husband_name: caseRecord.fatherHusbandName,
          date_of_birth: caseRecord.dateOfBirth,
          age: caseRecord.age,
          sex: caseRecord.sex,
          contact_number: caseRecord.contactNumber,
          contact_skip_reason: caseRecord.contactSkipReason,
          address_block_house: caseRecord.addressBlockHouse,
          address_street: caseRecord.addressStreet,
          address_city: caseRecord.addressCity,
          address_country: caseRecord.addressCountry,
          address_state: caseRecord.addressState,
          address_district: caseRecord.addressDistrict,
          address_district_other: caseRecord.addressDistrictOther,
          address_state_foreign: caseRecord.addressStateForeign,
          address_district_foreign: caseRecord.addressDistrictForeign,
          address_pin_code: caseRecord.addressPinCode,
          xray_result: caseRecord.xrayResult,
          symptoms_10s: caseRecord.symptoms10s,
          tb_past_history: caseRecord.tbPastHistory,
          hiv_status: caseRecord.hivStatus,
          art_status_at_referral: caseRecord.artStatusAtReferral,
          art_number: caseRecord.artNumber,
          remarks: caseRecord.remarks,
          xray_metadata: caseRecord.xrayMetadata ? {
            device_model: caseRecord.xrayMetadata.deviceModel,
            image_quality: caseRecord.xrayMetadata.imageQuality,
            attachment_ref: caseRecord.xrayMetadata.attachmentRef,
            ai_status: caseRecord.xrayMetadata.aiStatus,
          } : undefined,
        },
        phase2: followUp || null,
        revisions: revisions.map((r) => ({
          revisionNumber: r.revisionNumber,
          source: r.source,
          actorName: r.actorName,
          editReason: r.editReason,
          changedFields: r.changedFields,
          createdAt: r.createdAt,
        })),
      };
    }
  );

  // 4. Duplicate Inmate Candidate Check (Screening Guard)
  fastify.get(
    '/api/cases/check-duplicate',
    {
      preHandler: [fastify.authenticate],
    },
    async (request) => {
      const { district, name, fatherName } = request.query as any;
      if (!district || !name) {
        return { duplicates: [] };
      }
      const candidates = DatabaseClient.findDuplicateCandidates(district, name, fatherName);
      return {
        hasPotentialDuplicates: candidates.length > 0,
        duplicates: candidates.map((c) => ({
          caseId: c.caseId,
          uniqueId: c.uniqueId,
          inmateName: c.inmateName,
          fatherHusbandName: c.fatherHusbandName,
          age: c.age,
          screeningDate: c.screeningDate,
        })),
      };
    }
  );
};
