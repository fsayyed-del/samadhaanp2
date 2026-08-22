import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { healthRoutes } from './routes/health';
import { syncHealthRoutes } from './routes/sync-health';
import { lookupRoutes } from './routes/lookups';
import { caseRoutes } from './routes/cases';
import { followUpRoutes } from './routes/follow-up';
import { screeningSessionRoutes } from './routes/screening-sessions';
import { sheetRoutes } from './routes/sheets';
import { attachmentRoutes } from './routes/attachments';
import { entraAuthPlugin } from './plugins/auth';

export function buildServer() {
  const app = Fastify({
    logger: false,
    genReqId: () => crypto.randomUUID(),
    bodyLimit: 1048576, // 1MB payload limit
  });

  // Security Headers
  app.register(helmet, {
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  });

  // CORS Allowlist
  app.register(cors, {
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Idempotency-Key',
      'x-user-id',
      'x-user-role',
      'x-user-state',
      'x-user-district',
      'X-Webhook-Secret',
    ],
    credentials: true,
  });

  // Rate Limiting
  app.register(rateLimit, {
    max: 120,
    timeWindow: '1 minute',
    allowList: ['127.0.0.1'],
    errorResponseBuilder: (request, context) => ({
      statusCode: 429,
      error: 'Too Many Requests',
      code: 'RATE_LIMIT_EXCEEDED',
      message: `Rate limit exceeded. Try again in ${context.after}`,
      requestId: request.id,
    }),
  });

  // Structured Error Handler
  app.setErrorHandler((error: any, request, reply) => {
    if (reply.sent) return;

    let statusCode = error.statusCode || (error.status ? Number(error.status) : 500);
    if (statusCode < 400 || statusCode > 599) statusCode = 500;

    let code = error.code || 'INTERNAL_SERVER_ERROR';
    let message = error.message || 'An error occurred';
    let errorName = error.name || 'Error';

    if (error.validation) {
      statusCode = 400;
      code = 'VALIDATION_FAILED';
      message = 'Invalid request payload schema.';
      errorName = 'Bad Request';
    } else if (statusCode === 429) {
      code = 'RATE_LIMIT_EXCEEDED';
      errorName = 'Too Many Requests';
    } else if (statusCode === 401) {
      code = 'UNAUTHORIZED';
      errorName = 'Unauthorized';
    } else if (statusCode === 403) {
      code = 'FORBIDDEN';
      errorName = 'Forbidden';
    }

    reply.status(statusCode).send({
      statusCode,
      error: errorName,
      code,
      message,
      validationErrors: error.validation,
      requestId: request.id,
    });
  });

  // Register Entra Auth Plugin
  app.register(entraAuthPlugin);

  // Register Route Plugins
  app.register(healthRoutes);
  app.register(syncHealthRoutes);
  app.register(lookupRoutes);
  app.register(screeningSessionRoutes);
  app.register(caseRoutes);
  app.register(followUpRoutes);
  app.register(sheetRoutes);
  app.register(attachmentRoutes);

  return app;
}

if ((import.meta as any).main || process.env.RUN_STANDALONE === 'true') {
  const server = buildServer();
  const port = Number(process.env.API_PORT) || 3001;
  const host = process.env.API_HOST || '0.0.0.0';

  server.listen({ port, host }, (err, address) => {
    if (err) {
      console.error('[Fastify API Startup Error]', err);
      process.exit(1);
    }
    console.log(`[Samadhaan Phase 2 API] Server running at ${address}`);
  });

  const gracefulShutdown = async (signal: string) => {
    console.log(`[Fastify API] Received ${signal}. Shutting down...`);
    try {
      await server.close();
      console.log('[Fastify API] Server successfully stopped.');
      process.exit(0);
    } catch (err) {
      console.error('[Fastify API Error during shutdown]', err);
      process.exit(1);
    }
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}
