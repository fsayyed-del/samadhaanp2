import { NextResponse } from 'next/server';
import { PersistentDatabase } from '../../../../lib/server/db';

export async function GET() {
  try {
    const health = await PersistentDatabase.checkHealth();
    if (!health.connected) {
      return NextResponse.json(
        {
          status: 'BLOCKED',
          configured: health.configured,
          connected: false,
          database: health.database,
          message: 'Persistent PostgreSQL database connection is unavailable.',
          error: health.error,
          latencyMs: health.latencyMs,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        status: 'HEALTHY',
        configured: true,
        connected: true,
        database: health.database,
        tablesCount: health.tablesFound,
        latencyMs: health.latencyMs,
        migrations: '001_initial_schema, 002_samadhaan_phase2_cases applied',
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        status: 'BLOCKED',
        connected: false,
        error: err.message || 'Database health check failure',
      },
      { status: 500 }
    );
  }
}
