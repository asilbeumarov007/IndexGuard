import { NextRequest, NextResponse } from "next/server";
import { fetchCbuRatesByDate, STAT_UZ_INDEX } from "@/lib/opendata/cbu-stat";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get("date");

  const [latest, historical] = await Promise.all([
    fetchCbuRatesByDate(null),
    dateParam ? fetchCbuRatesByDate(dateParam) : Promise.resolve(null),
  ]);

  return NextResponse.json({
    latest,
    historical,
    statUz: STAT_UZ_INDEX,
  });
}
