import { NextResponse } from 'next/server';
import { ServerDatabase } from '../../../../lib/server/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district');
    const name = searchParams.get('name');
    const fatherName = searchParams.get('fatherName');

    if (!district || !name || name.trim().length < 3) {
      return NextResponse.json({ hasPotentialDuplicates: false, duplicates: [] });
    }

    const allCases = Array.from(ServerDatabase.getCasesMap().values());
    const candidates = allCases.filter((c) => {
      const matchDist = c.districtCode.toLowerCase() === district.toLowerCase();
      const matchName = c.inmateName.toLowerCase().trim() === name.toLowerCase().trim();
      const matchFather = fatherName
        ? c.fatherHusbandName?.toLowerCase().trim() === fatherName.toLowerCase().trim()
        : false;
      return matchDist && (matchName || matchFather);
    });

    return NextResponse.json({
      hasPotentialDuplicates: candidates.length > 0,
      duplicates: candidates.map((c) => ({
        caseId: c.caseId,
        uniqueId: c.uniqueId,
        inmateName: c.inmateName,
        fatherHusbandName: c.fatherHusbandName,
        age: c.age,
        screeningDate: c.screeningDate,
      })),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to check duplicates',
      },
      { status: 500 }
    );
  }
}
