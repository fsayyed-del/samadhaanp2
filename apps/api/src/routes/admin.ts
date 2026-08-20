import type { FastifyPluginAsync } from 'fastify';
import { DatabaseClient } from '../db/client';
import { FormDefinitionSchema } from '@aff/form-schema';
import { LookupDatasetResponseSchema } from '@aff/contracts';
import { requireRoles } from '../plugins/auth';

export const adminRoutes: FastifyPluginAsync = async (fastify) => {
  // Enforce Entra ID authentication and administrator role for all /v1/admin/* endpoints
  fastify.addHook('preHandler', (fastify as any).authenticate);
  fastify.addHook('preHandler', requireRoles(['administrator']));

  // Admin: Publish new immutable Form Version
  fastify.post<{ Body: unknown }>('/v1/admin/forms/publish', async (request, reply) => {
    const parse = FormDefinitionSchema.safeParse(request.body);
    if (!parse.success) {
      reply.status(400);
      return {
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid FormDefinition schema for publication.',
        validationErrors: parse.error.flatten().fieldErrors,
      };
    }

    const form = parse.data as any;
    await DatabaseClient.publishFormVersion(form);

    reply.status(201);
    return {
      message: `Form ${form.formId} version ${form.version} published successfully.`,
      publishedAt: form.publishedAt,
    };
  });

  // Admin: Publish new immutable Lookup Dataset Version
  fastify.post<{ Body: unknown }>('/v1/admin/lookups/publish', async (request, reply) => {
    const parse = LookupDatasetResponseSchema.safeParse(request.body);
    if (!parse.success) {
      reply.status(400);
      return {
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid LookupDataset schema for publication.',
        validationErrors: parse.error.flatten().fieldErrors,
      };
    }

    const lookup = parse.data;
    await DatabaseClient.publishLookupDataset(lookup);

    reply.status(201);
    return {
      message: `Lookup dataset ${lookup.datasetId} version ${lookup.version} published successfully.`,
      publishedAt: lookup.publishedAt,
    };
  });

  // Admin: List Export Jobs
  fastify.get('/v1/admin/export-jobs', async () => {
    const jobs = await DatabaseClient.listExportJobs();
    return { exportJobs: jobs };
  });

  // Admin: Retry failed Export Job
  fastify.post<{ Params: { id: string } }>(
    '/v1/admin/export-jobs/:id/retry',
    async (request, reply) => {
      const { id } = request.params;
      const job = await DatabaseClient.retryExportJob(id);

      if (!job) {
        reply.status(404);
        return {
          statusCode: 404,
          error: 'Not Found',
          message: `Export job with ID "${id}" was not found.`,
        };
      }

      return {
        jobId: job.jobId,
        status: job.status,
        requeuedAt: new Date().toISOString(),
      };
    },
  );

  // Admin: Audit Log Viewer
  fastify.get('/v1/admin/audit-events', async () => {
    const events = await DatabaseClient.listAuditEvents();
    return { auditEvents: events };
  });
};
