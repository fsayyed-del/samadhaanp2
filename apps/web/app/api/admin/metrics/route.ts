import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const state = searchParams.get('state');
    const metrics = await ServerDatabase.getMetrics(state || undefined);
    return NextResponse.json(metrics);
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to fetch metrics from PostgreSQL database',
      },
      { status: 500 }
    );
  }
}
