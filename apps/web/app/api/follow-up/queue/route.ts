import { NextResponse } from 'next/server';
import { ServerDatabase, normalizeStateCode } from '../../../../lib/server/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rawState = searchParams.get('state');
    const queueType = (searchParams.get('queueType') || 'all') as any;
    const search = searchParams.get('search') || undefined;

    const normalizedState = normalizeStateCode(rawState);

    const result = await ServerDatabase.getFollowUpQueue({
      stateCode: normalizedState && normalizedState !== 'all' ? normalizedState : undefined,
      queueType,
      search,
    });

    return NextResponse.json({
      queueType: result.queueType,
      state: result.stateCode,
      totalItems: result.totalItems,
      items: result.items,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to fetch follow-up queue from PostgreSQL database',
      },
      { status: 500 }
    );
  }
}
