import type { FastifyPluginAsync } from 'fastify';
import { TBScreeningSurveyV12 } from '@aff/form-schema';

export const formRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/api/forms/tb-screening', async () => {
    return TBScreeningSurveyV12;
  });

  fastify.get('/v1/forms', async () => {
    return { forms: [TBScreeningSurveyV12] };
  });

  fastify.get<{ Params: { id: string; version: string } }>(
    '/v1/forms/:id/versions/:version',
    async (_request) => {
      return TBScreeningSurveyV12;
    },
  );
};
