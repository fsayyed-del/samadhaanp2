import type { FastifyPluginAsync } from 'fastify';
import { DatabaseClient } from '../db/client';
import { requireRoles } from '../plugins/auth';
import '../plugins/auth';

export const adminRoutes: FastifyPluginAsync = async (fastify) => {
  // Enforce Entra ID authentication and administrator role for all /api/admin/* endpoints
  fastify.addHook('preHandler', fastify.authenticate);
  fastify.addHook('preHandler', requireRoles(['administrator']));

  // Admin: Outbox status & queue inspection
  fastify.get('/api/admin/outbox', async () => {
    const jobs = DatabaseClient.claimOutboxBatch('sheets_export', 50);
    return { queuedJobs: jobs };
  });

  // Admin: Summary metrics
  fastify.get('/api/admin/metrics', async () => {
    const allCases = DatabaseClient.listCases();
    return {
      totalCases: allCases.length,
      phase1Only: allCases.filter((c) => c.currentPhase === 'phase1').length,
      phase2Active: allCases.filter((c) => c.currentPhase === 'phase2').length,
      casesClosed: allCases.filter((c) => c.currentPhase === 'closed').length,
      followupRequired: allCases.filter((c) => c.followupRequired).length,
    };
  });
};
