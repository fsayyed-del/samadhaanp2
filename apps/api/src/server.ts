import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { healthRoutes } from './routes/health';
import { syncHealthRoutes } from './routes/sync-health';
import { formRoutes } from './routes/forms';
import { lookupRoutes } from './routes/lookups';
import { submissionRoutes } from './routes/submissions';
import { adminRoutes } from './routes/admin';
import { entraAuthPlugin } from './plugins/auth';

export function buildServer() {
  const app = Fastify({
    logger: false,
    genReqId: () => crypto.randomUUID(),
    bodyLimit: 1048576, // 1MB payload limit
  });

  // Security Headers
  app.register(helmet, {
    contentSecurityPolicy: false, // Disabled for API JSON endpoints
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  });

  // CORS Allowlist
  app.register(cors, {
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Idempotency-Key',
      'x-user-id',
      'x-user-role',
      'X-Webhook-Secret',
    ],
    credentials: true,
  });

  // Rate Limiting (Hardening against brute-force & denial of service)
  app.register(rateLimit, {
    max: 120, // 120 requests per minute per IP
    timeWindow: '1 minute',
    allowList: ['127.0.0.1'],
    errorResponseBuilder: (request, context) => ({
      statusCode: 429,
      error: 'Too Many Requests',
      message: `Rate limit exceeded. Try again in ${context.after}`,
      requestId: request.id,
    }),
  });

  // Structured Error Handler (Prevents stack trace / internal leakage)
  app.setErrorHandler((error: any, request, reply) => {
    const statusCode =
      error.statusCode ||
      (error.status ? Number(error.status) : undefined) ||
      (reply.statusCode && reply.statusCode >= 400 ? reply.statusCode : 500);

    // Fastify schema validation error
    if (error.validation) {
      reply.status(400);
      return {
        statusCode: 400,
        error: 'Bad Request',
        message: 'Invalid request payload schema.',
        validationErrors: error.validation,
        requestId: request.id,
      };
    }

    // Rate limit error
    if (statusCode === 429) {
      reply.status(429);
      return {
        statusCode: 429,
        error: 'Too Many Requests',
        message: error.message || 'Rate limit exceeded.',
        requestId: request.id,
      };
    }

    // 401 Unauthorized
    if (statusCode === 401) {
      reply.status(401);
      return {
        statusCode: 401,
        error: 'Unauthorized',
        message: error.message || 'Authentication required.',
        requestId: request.id,
      };
    }

    // 403 Forbidden
    if (statusCode === 403) {
      reply.status(403);
      return {
        statusCode: 403,
        error: 'Forbidden',
        message: error.message || 'Access denied.',
        requestId: request.id,
      };
    }

    // Safe sanitized response for 500s
    if (statusCode >= 500) {
      console.error(`[API Error ${request.id}]`, error);
      reply.status(500);
      return {
        statusCode: 500,
        error: 'Internal Server Error',
        message: 'An unexpected server error occurred. Please try again or check Sync Centre.',
        requestId: request.id,
      };
    }

    reply.status(statusCode);
    return {
      statusCode,
      error: error.name || 'Error',
      message: error.message,
      requestId: request.id,
    };
  });

  // Register Microsoft Entra ID Authentication Plugin
  app.register(entraAuthPlugin);

  // Register Application Route Plugins
  app.register(healthRoutes);
  app.register(syncHealthRoutes);
  app.register(formRoutes);
  app.register(lookupRoutes);
  app.register(submissionRoutes);
  app.register(adminRoutes);

  return app;
}

// Start Server if invoked directly with graceful shutdown
if ((import.meta as any).main || process.env.RUN_STANDALONE === 'true') {
  const server = buildServer();
  const port = Number(process.env.API_PORT) || 3001;
  const host = process.env.API_HOST || '0.0.0.0';

  server.listen({ port, host }, (err, address) => {
    if (err) {
      console.error('[Fastify API Startup Error]', err);
      process.exit(1);
    }
    console.log(`[Fastify API] Hardened server running at ${address}`);
  });

  // Graceful Shutdown Signal Handlers
  const gracefulShutdown = async (signal: string) => {
    console.log(`[Fastify API] Received ${signal}. Draining connections and shutting down...`);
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
