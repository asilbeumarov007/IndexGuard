import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  callGeminiJson,
  fallbackParseContract,
  type ExtractedContract,
  type RiskAuditItem,
} from "@/lib/ai/gemini";

const schema = z.object({
  rawText: z.string().min(15, "Kamida 15 ta belgidan iborat shartnoma matnini kiriting").max(8000),
});

interface GeminiAnalysisResult {
  extracted?: ExtractedContract;
  riskAudit?: RiskAuditItem[];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Matn noto‘g‘ri" },
        { status: 400 }
      );
    }

    const fallback = fallbackParseContract(parsed.data.rawText);

    const systemPrompt = `Siz O‘zbekiston B2B shartnomalari bo‘yicha yuridik-moliyaviy tahlilchisiz.
Berilgan shartnoma matnidan faqat aniq ko‘ringan ma’lumotlarni ajratib oling va 3 ta risk audit xulosasini o‘zbek tilida bering.
JSON strukturasi:
{
  "extracted": {
    "contractNumber": string | null,
    "counterpartyName": string | null,
    "counterpartyStir": string | null,
    "contractAmountUzs": number | null,
    "startDate": "YYYY-MM-DD" | null,
    "currency": "CNY" | "USD" | "EUR" | "TRY" | null,
    "fxSharePct": number | null,
    "baseMarginPct": number | null
  },
  "riskAudit": [
    { "title": string, "status": "HIGH" | "MEDIUM" | "OK", "detail": string }
  ]
}
Hech qachon mavjud bo‘lmagan raqamlarni o‘ylab topmang (topilmasa null yozing).`;

    const ai = await callGeminiJson<GeminiAnalysisResult>(systemPrompt, parsed.data.rawText);

    if (ai.ok && ai.data) {
      const mergedExtracted: ExtractedContract = {
        contractNumber: ai.data.extracted?.contractNumber || fallback.extracted.contractNumber,
        counterpartyName: ai.data.extracted?.counterpartyName || fallback.extracted.counterpartyName,
        counterpartyStir: ai.data.extracted?.counterpartyStir || fallback.extracted.counterpartyStir,
        contractAmountUzs:
          typeof ai.data.extracted?.contractAmountUzs === "number" &&
          ai.data.extracted.contractAmountUzs > 0
            ? ai.data.extracted.contractAmountUzs
            : fallback.extracted.contractAmountUzs,
        startDate:
          ai.data.extracted?.startDate && /^\d{4}-\d{2}-\d{2}$/.test(ai.data.extracted.startDate)
            ? ai.data.extracted.startDate
            : fallback.extracted.startDate,
        currency: ai.data.extracted?.currency || fallback.extracted.currency,
        fxSharePct:
          typeof ai.data.extracted?.fxSharePct === "number"
            ? Math.min(100, Math.max(0, ai.data.extracted.fxSharePct))
            : fallback.extracted.fxSharePct,
        baseMarginPct:
          typeof ai.data.extracted?.baseMarginPct === "number"
            ? Math.min(80, Math.max(1, ai.data.extracted.baseMarginPct))
            : fallback.extracted.baseMarginPct,
      };

      const riskAudit =
        Array.isArray(ai.data.riskAudit) && ai.data.riskAudit.length > 0
          ? ai.data.riskAudit.slice(0, 4)
          : fallback.riskAudit;

      return NextResponse.json({
        mode: "GEMINI_LIVE",
        extracted: mergedExtracted,
        riskAudit,
      });
    }

    return NextResponse.json({
      mode: "DETERMINISTIC_FALLBACK",
      extracted: fallback.extracted,
      riskAudit: fallback.riskAudit,
      note: ai.ok ? undefined : ai.reason,
    });
  } catch (err) {
    console.error("analyze-contract error:", err);
    return NextResponse.json(
      { error: "Shartnomani tahlil qilishda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}
