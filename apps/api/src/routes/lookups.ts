import type { FastifyPluginAsync } from 'fastify';
import { DatabaseClient } from '../db/client';
import '../plugins/auth';

export const lookupRoutes: FastifyPluginAsync = async (fastify) => {
  // Current authenticated user identity & permissions
  fastify.get(
    '/api/me',
    {
      preHandler: [fastify.authenticate],
    },
    async (request) => {
      const user = request.user!;
      return {
        id: user.userId,
        email: user.email,
        displayName: user.name,
        role: user.role,
        scopes: user.scopes,
      };
    }
  );

  // Closed settings / Prisons lookup
  fastify.get(
    '/api/lookups/closed-settings',
    {
      preHandler: [fastify.authenticate],
    },
    async (request) => {
      const query = request.query as any;
      const facilities = DatabaseClient.getClosedSettings(query.state);
      return {
        closedSettings: facilities,
        totalCount: facilities.length,
      };
    }
  );

  // Backwards compatibility endpoint
  fastify.get<{ Querystring: { version?: string; datasetId?: string } }>(
    '/v1/lookups/art-centres',
    async () => {
      return {
        version: '2026.1',
        publishedAt: new Date().toISOString(),
        states: [],
        districts: [],
        closedSettings: DatabaseClient.getClosedSettings(),
      };
    }
  );
};
