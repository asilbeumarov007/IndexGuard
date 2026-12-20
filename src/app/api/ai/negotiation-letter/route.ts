import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { callGeminiText, fallbackNegotiationLetter } from "@/lib/ai/gemini";

const schema = z.object({
  documentId: z.string().min(1),
  contractNumber: z.string().min(1),
  counterpartyName: z.string().min(1),
  currency: z.enum(["USD", "CNY", "EUR", "TRY"]),
  startDate: z.string().min(4),
  startRate: z.number().positive(),
  currentRate: z.number().positive(),
  annualCpiPct: z.number().min(0),
  oldAmountUzs: z.number().positive(),
  newAmountUzs: z.number().positive(),
  deltaUzs: z.number().min(0),
  deltaPct: z.number().min(0),
  verifyUrl: z.string().min(1),
  language: z.enum(["uz", "ru"]).default("uz"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Ma’lumotlar yetarli emas" },
        { status: 400 }
      );
    }

    const p = parsed.data;
    const langName = p.language === "ru" ? "rus tilida (rasmiy B2B ish uslubi)" : "o‘zbek tilida (lotin, rasmiy B2B ish uslubi)";

    const systemPrompt = `Siz tajribali korporativ yurist va B2B muzokarachisiz.
Vazifa: ${langName} kontragentga shartnoma narxini indeksatsiya qilish bo‘yicha diplomatik, hurmatli va dalillangan rasmiy xat yozing.
QAT’IY QOIDA:
- Faqat berilgan ANIQ raqamlardan foydalaning; hech qaysi raqamni qayta hisoblamang va o‘ylab topmang.
- Xat oxirida albatta verifikatsiya havolasini (/verify) keltiring.
- Qisqa va aniq yozing (180–260 so‘z).`;

    const userText = JSON.stringify(p, null, 2);
    const ai = await callGeminiText(systemPrompt, userText);

    if (ai.ok) {
      return NextResponse.json({
        mode: "GEMINI_LIVE",
        letter: ai.text,
      });
    }

    return NextResponse.json({
      mode: "DETERMINISTIC_FALLBACK",
      letter: fallbackNegotiationLetter(p),
      note: ai.reason,
    });
  } catch (err) {
    console.error("negotiation-letter error:", err);
    return NextResponse.json(
      { error: "Xat yaratishda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}
