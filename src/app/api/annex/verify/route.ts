import { NextRequest, NextResponse } from "next/server";
import { verifyAnnexPayload } from "@/lib/opendata/cbu-stat";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const d = searchParams.get("d") || "";
  const s = searchParams.get("s") || "";

  const result = verifyAnnexPayload(d, s);
  return NextResponse.json(result, { status: result.valid ? 200 : 400 });
}
