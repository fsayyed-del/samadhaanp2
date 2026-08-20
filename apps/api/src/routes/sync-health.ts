import type { FastifyPluginAsync } from 'fastify';
import type { SyncHealthResponse } from '@aff/contracts';

export const syncHealthRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/v1/sync/health', async (): Promise<SyncHealthResponse> => {
    return {
      status: 'ok',
      reachable: true,
      serverTime: new Date().toISOString(),
      minClientVersion: '1.0.0',
      currentFormVersions: {
        'art-centre-mental-health': '1.0.0',
      },
      currentLookupVersions: {
        'art-centres-national': '2026.1.0',
      },
    };
  });
};
