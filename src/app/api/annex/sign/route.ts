import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  computeContractIndexation,
  fetchCbuRatesByDate,
  makeDocumentId,
  signAnnexPayload,
  STAT_UZ_INDEX,
  type SignedAnnexPayload,
} from "@/lib/opendata/cbu-stat";

const signSchema = z.object({
  contractNumber: z.string().min(1).max(60),
  counterpartyName: z.string().min(2).max(160),
  counterpartyStir: z.string().min(6).max(20),
  contractAmountUzs: z.number().positive().max(1_000_000_000_000),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  baseMarginPct: z.number().min(1).max(85),
  currency: z.enum(["USD", "CNY", "EUR", "TRY"]),
  fxSharePct: z.number().min(0).max(100),
  localCpiSharePct: z.number().min(0).max(100),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = signSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Ma’lumotlar noto‘g‘ri kiritilgan";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const input = parsed.data;
    const [cbuStart, cbuLatest] = await Promise.all([
      fetchCbuRatesByDate(input.startDate),
      fetchCbuRatesByDate(null),
    ]);

    const startRate = cbuStart.rates.find((r) => r.code === input.currency)?.rate;
    const currentRate = cbuLatest.rates.find((r) => r.code === input.currency)?.rate;
    if (!startRate || !currentRate) {
      return NextResponse.json(
        { error: `${input.currency} kursi topilmadi` },
        { status: 502 }
      );
    }

    const calculation = computeContractIndexation({
      ...input,
      startRate,
      currentRate,
      annualCpiPct: STAT_UZ_INDEX.annualCpiPct,
    });

    const documentId = makeDocumentId();
    const issuedAt = new Date().toISOString();

    const annexPayload: SignedAnnexPayload = {
      id: documentId,
      ts: issuedAt,
      cn: input.contractNumber,
      cp: input.counterpartyName,
      st: input.counterpartyStir,
      sd: input.startDate,
      cur: input.currency,
      sr: startRate,
      cr: currentRate,
      src:
        cbuStart.source === "LIVE_CBU_API" && cbuLatest.source === "LIVE_CBU_API"
          ? "LIVE_CBU_API"
          : "FALLBACK_SNAPSHOT",
      cpi: STAT_UZ_INDEX.annualCpiPct,
      fxS: input.fxSharePct,
      cpiS: input.localCpiSharePct,
      bm: input.baseMarginPct,
      rm: calculation.realMarginPct,
      oa: input.contractAmountUzs,
      na: calculation.recommendedAmountUzs,
      dlt: calculation.adjustmentDeltaUzs,
      pct: calculation.adjustmentPct,
      ep: calculation.erodedProfitUzs,
    };

    const signed = signAnnexPayload(annexPayload);

    return NextResponse.json({
      documentId: signed.documentId,
      issuedAt,
      verifyPath: signed.verifyPath,
      signature: signed.s,
      payload: annexPayload,
      calculation,
      cbuStartDate: cbuStart.rateDate,
      cbuCurrentDate: cbuLatest.rateDate,
      cbuStartSource: cbuStart.source,
      cbuCurrentSource: cbuLatest.source,
    });
  } catch (err) {
    console.error("Annex sign error:", err);
    return NextResponse.json(
      { error: "Dalolatnomani imzolashda server xatoligi yuz berdi" },
      { status: 500 }
    );
  }
}
