import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  escapeHtml,
  getTelegramBotUsername,
  sendIndexGuardTelegram,
} from "@/lib/telegram/bot";

const schema = z.object({
  company: z.string().min(2).max(160),
  stir: z.string().max(30).optional(),
  contact: z.string().min(3).max(120),
  plan: z.string().min(2).max(60),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Ariza ma’lumotlari to‘liq emas" },
        { status: 400 }
      );
    }

    const { company, stir, contact, plan } = parsed.data;
    const html = [
      `🔥 <b>Yangi B2B Pilot Arizasi — IndexGuard</b>`,
      "",
      `🏢 Kompaniya: <b>${escapeHtml(company)}</b>`,
      `🆔 STIR: ${escapeHtml(stir || "kiritilmagan")}`,
      `📦 Tarif: <b>${escapeHtml(plan)}</b>`,
      `📞 Aloqa: <b>${escapeHtml(contact)}</b>`,
      `🕒 Vaqt: ${new Date().toLocaleString("uz-UZ")}`,
    ].join("\n");

    const tg = await sendIndexGuardTelegram(html);

    return NextResponse.json({
      ok: true,
      telegramSent: tg.ok,
      needsStart: tg.ok ? false : Boolean(tg.needsStart),
      botUsername: getTelegramBotUsername(),
      note: tg.ok ? undefined : tg.error,
    });
  } catch (err) {
    console.error("leads error:", err);
    return NextResponse.json(
      { error: "Arizani yuborishda xatolik" },
      { status: 500 }
    );
  }
}
