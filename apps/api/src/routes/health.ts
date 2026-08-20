import type { FastifyPluginAsync } from 'fastify';
import { DatabaseClient } from '../db/client';

export const healthRoutes: FastifyPluginAsync = async (fastify) => {
  // Liveness probe: verifies process is alive and responsive
  fastify.get('/health/live', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Readiness probe: verifies active database connectivity and query health
  fastify.get('/health/ready', async (_request, reply) => {
    const dbStatus = await DatabaseClient.checkDatabaseConnectivity();
    if (!dbStatus.ok) {
      reply.status(503);
      return {
        status: 'unhealthy',
        ready: false,
        timestamp: new Date().toISOString(),
        error: dbStatus.error || 'Database storage is unreachable',
        latencyMs: dbStatus.latencyMs,
      };
    }

    return {
      status: 'ok',
      ready: true,
      timestamp: new Date().toISOString(),
      latencyMs: dbStatus.latencyMs,
    };
  });

  // Startup probe
  fastify.get('/health/startup', async () => {
    return { status: 'ok', startupComplete: true, timestamp: new Date().toISOString() };
  });
};
