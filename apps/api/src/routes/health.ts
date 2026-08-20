import type { FastifyPluginAsync } from 'fastify';

export const healthRoutes: FastifyPluginAsync = async (fastify) => {
  // Liveness probe
  fastify.get('/health/live', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Readiness probe
  fastify.get('/health/ready', async () => {
    return { status: 'ok', ready: true, timestamp: new Date().toISOString() };
  });

  // Startup probe
  fastify.get('/health/startup', async () => {
    return { status: 'ok', startupComplete: true, timestamp: new Date().toISOString() };
  });
};
