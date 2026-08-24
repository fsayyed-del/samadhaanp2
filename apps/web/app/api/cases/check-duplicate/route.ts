import { NextResponse } from 'next/server';
import { PostgresService } from '../../../../lib/server/postgres-pool';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const district = searchParams.get('district');
    const name = searchParams.get('name');
    const fatherName = searchParams.get('fatherName');

    if (!district || !name || name.trim().length < 3) {
      return NextResponse.json({ hasPotentialDuplicates: false, duplicates: [] });
    }

    const query = `
      SELECT case_id, unique_id, inmate_name, father_husband_name, age, screening_date
      FROM cases
      WHERE district_code = $1 AND (
        inmate_name ILIKE $2 OR 
        ($3::text IS NOT NULL AND father_husband_name ILIKE $3)
      )
      LIMIT 10;
    `;

    const res = await PostgresService.query(query, [
      district.toLowerCase().trim(),
      name.trim(),
      fatherName ? fatherName.trim() : null,
    ]);

    return NextResponse.json({
      hasPotentialDuplicates: res.rows.length > 0,
      duplicates: res.rows.map((r) => ({
        caseId: r.case_id,
        uniqueId: r.unique_id,
        inmateName: r.inmate_name,
        fatherHusbandName: r.father_husband_name,
        age: r.age,
        screeningDate: r.screening_date ? r.screening_date.toISOString().split('T')[0] : '',
      })),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Internal Server Error',
        message: error?.message || 'Failed to check duplicates in PostgreSQL database',
      },
      { status: 500 }
    );
  }
}
