import Fastify from 'fastify';
import cors from '@fastify/cors';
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
  });

  // CORS Allowlist
  app.register(cors, {
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key', 'x-user-id', 'x-user-role'],
    credentials: true,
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

// Start Server if invoked directly
if ((import.meta as any).main || process.env.RUN_STANDALONE === 'true') {
  const server = buildServer();
  const port = Number(process.env.API_PORT) || 3001;
  const host = process.env.API_HOST || '0.0.0.0';

  server.listen({ port, host }, (err, address) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`[Fastify API] Server running at ${address}`);
  });
}
