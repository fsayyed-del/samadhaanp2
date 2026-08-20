import type { FastifyPluginAsync } from 'fastify';
import { DatabaseClient } from '../db/client';

export const formRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/v1/forms', async () => {
    const forms = await DatabaseClient.listPublishedForms();
    return { forms };
  });

  fastify.get<{ Params: { id: string; version: string } }>(
    '/v1/forms/:id/versions/:version',
    async (request, reply) => {
      const { id, version } = request.params;
      const form = await DatabaseClient.getFormVersion(id, version);

      if (!form) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          message: `Form "${id}" version "${version}" not found.`,
        };
      }

      return form;
    },
  );
};
