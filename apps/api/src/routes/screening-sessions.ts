import type { FastifyPluginAsync } from 'fastify';
import { CreateScreeningSessionRequestSchema } from '@aff/contracts';
import { DatabaseClient } from '../db/client';
import { requireRoles, checkScopeAccess } from '../plugins/auth';
import '../plugins/auth';

export const screeningSessionRoutes: FastifyPluginAsync = async (fastify) => {
  // Create Screening Session (Coordinator & Admin)
  fastify.post(
    '/api/screening-sessions',
    {
      preHandler: [fastify.authenticate, requireRoles(['coordinator', 'administrator'])],
    },
    async (request, reply) => {
      const user = request.user!;
      const parseResult = CreateScreeningSessionRequestSchema.safeParse(request.body);

      if (!parseResult.success) {
        reply.status(400);
        return {
          statusCode: 400,
          error: 'Bad Request',
          code: 'VALIDATION_FAILED',
          message: 'Invalid screening session payload.',
          validationErrors: parseResult.error.flatten().fieldErrors,
          requestId: request.id,
        };
      }

      const sessionReq = parseResult.data;

      if (!checkScopeAccess(user, sessionReq.stateCode, sessionReq.districtCode)) {
        reply.status(403);
        return {
          statusCode: 403,
          error: 'Forbidden',
          code: 'SCOPE_ACCESS_DENIED',
          message: 'Cannot create screening session outside assigned geographic scope.',
          requestId: request.id,
        };
      }

      const sessionId = crypto.randomUUID();
      const newSession = DatabaseClient.createSession({
        id: sessionId,
        sessionDate: sessionReq.sessionDate,
        stateCode: sessionReq.stateCode,
        districtCode: sessionReq.districtCode,
        closedSettingId: sessionReq.closedSettingId,
        coordinatorName: sessionReq.coordinatorName,
        status: 'active',
        totalScreenedCount: 0,
        symptomaticCount: 0,
        xraySuspectedCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      reply.status(201);
      return newSession;
    }
  );

  // List Screening Sessions
  fastify.get(
    '/api/screening-sessions',
    {
      preHandler: [fastify.authenticate],
    },
    async (request) => {
      const user = request.user!;
      const query = request.query as any;
      const stateFilter = query.state || (user.role !== 'administrator' && user.scopes[0]?.stateCode !== 'all' ? user.scopes[0]?.stateCode : undefined);

      const sessions = DatabaseClient.listSessions(stateFilter);
      return { sessions, totalCount: sessions.length };
    }
  );
};
