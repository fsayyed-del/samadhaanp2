import type { FastifyPluginAsync } from 'fastify';
import type { SyncHealthResponse } from '@aff/contracts';

export const syncHealthRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/api/sync/health', async (): Promise<SyncHealthResponse> => {
    return {
      status: 'ok',
      reachable: true,
      serverTime: new Date().toISOString(),
      minClientVersion: '2.0.0',
      activeFormVersion: '12',
    };
  });

  fastify.get('/v1/sync/health', async (): Promise<SyncHealthResponse> => {
    return {
      status: 'ok',
      reachable: true,
      serverTime: new Date().toISOString(),
      minClientVersion: '2.0.0',
      activeFormVersion: '12',
    };
  });
};
