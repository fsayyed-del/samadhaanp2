import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    totalCases: 0,
    phase1Only: 0,
    phase2Active: 0,
    casesClosed: 0,
    followupRequired: 0,
  });
}
