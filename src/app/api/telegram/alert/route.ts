import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  escapeHtml,
  getTelegramBotUsername,
  sendIndexGuardTelegram,
} from "@/lib/telegram/bot";

const schema = z.object({
  title: z.string().min(2).max(160),
  lines: z.array(z.string().min(1).max(300)).min(1).max(20),
  verifyUrl: z.string().max(1500).optional(),
  chatId: z.string().max(40).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Alert ma’lumotlari noto‘g‘ri" },
        { status: 400 }
      );
    }

    const { title, lines, verifyUrl, chatId } = parsed.data;
    const htmlParts = [
      `🛡 <b>${escapeHtml(title)}</b>`,
      "",
      ...lines.map((l) => escapeHtml(l)),
    ];
    if (verifyUrl) {
      htmlParts.push("", `🔎 Tekshirish: ${escapeHtml(verifyUrl)}`);
    }
    const htmlMessage = htmlParts.join("\n");

    const result = await sendIndexGuardTelegram(htmlMessage, chatId);
    const botUsername = getTelegramBotUsername();

    if (result.ok) {
      return NextResponse.json({
        sent: true,
        chatId: result.chatId,
        botUsername,
        preview: htmlMessage,
      });
    }

    return NextResponse.json({
      sent: false,
      needsStart: result.needsStart,
      reason: result.error,
      botUsername,
      preview: htmlMessage,
    });
  } catch (err) {
    console.error("telegram alert error:", err);
    return NextResponse.json(
      { error: "Telegram alert yuborishda xatolik" },
      { status: 500 }
    );
  }
}
