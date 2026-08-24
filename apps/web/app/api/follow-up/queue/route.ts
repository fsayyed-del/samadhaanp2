import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const queueType = searchParams.get('queueType') || 'all';

  return NextResponse.json({
    queueType,
    totalItems: 0,
    items: [],
  });
}
