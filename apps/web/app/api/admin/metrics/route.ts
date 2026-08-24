import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const state = searchParams.get('state');
    const metrics = await ServerDatabase.getMetrics(state || undefined);
    return NextResponse.json(metrics);
  } catch (error: any) {
    return NextResponse.json({
      totalCases: 0,
      phase1Screened: 0,
      phase2Followups: 0,
      tbPositive: 0,
      onTreatment: 0,
      databaseStatus: 'offline',
    });
  }
}
