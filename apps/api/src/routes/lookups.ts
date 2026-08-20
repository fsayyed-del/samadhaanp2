import type { FastifyPluginAsync } from 'fastify';
import { DatabaseClient } from '../db/client';

export const lookupRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Querystring: { version?: string; datasetId?: string } }>(
    '/v1/lookups/art-centres',
    async (request, reply) => {
      const { datasetId = 'art-centres-national', version } = request.query;
      const dataset = await DatabaseClient.getLookupDataset(datasetId, version);

      if (!dataset) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          message: `Lookup dataset "${datasetId}" not found.`,
        };
      }

      return dataset;
    },
  );
};
