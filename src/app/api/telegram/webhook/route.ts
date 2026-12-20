import { NextRequest, NextResponse } from "next/server";
import {
  computeContractIndexation,
  fetchCbuRatesByDate,
  STAT_UZ_INDEX,
  type IndexCurrency,
} from "@/lib/opendata/cbu-stat";
import { fallbackParseContract } from "@/lib/ai/gemini";
import {
  escapeHtml,
  rememberChatId,
  sendTelegramReply,
  type InlineKeyboardButton,
} from "@/lib/telegram/bot";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://index-guard-delta.vercel.app";

const MAIN_KEYBOARD: InlineKeyboardButton[][] = [
  [
    { text: "📊 Indeksatsiya Qalqon", url: `${SITE_URL}/indeksatsiya` },
    { text: "💼 Portfel", url: `${SITE_URL}/portfel` },
  ],
  [
    { text: "🔎 Hujjat tekshirish", url: `${SITE_URL}/verify` },
    { text: "🎯 Tariflar & API", url: `${SITE_URL}/tariflar` },
  ],
];

function fmtUzs(v: number): string {
  return `${Math.round(v).toLocaleString("ru-RU")} so‘m`;
}

function getSixMonthsAgoIso(): string {
  const d = new Date();
  d.setMonth(d.getMonth() - 6);
  return d.toISOString().slice(0, 10);
}

export async function POST(request: NextRequest) {
  try {
    const update = (await request.json().catch(() => null)) as {
      message?: {
        chat?: { id?: number; first_name?: string };
        text?: string;
      };
    } | null;

    const chatId = update?.message?.chat?.id;
    const rawText = (update?.message?.text || "").trim();

    if (!chatId || !rawText) {
      return NextResponse.json({ ok: true });
    }

    rememberChatId(chatId);
    const cmd = rawText.split(/\s+/)[0].toLowerCase().replace(/@\w+$/, "");

    // /start or /help
    if (cmd === "/start" || cmd === "/help") {
      const name = update?.message?.chat?.first_name || "hamkor";
      const text = [
        `🛡 <b>Assalomu alaykum, ${escapeHtml(name)}!</b>`,
        `Men — <b>IndexGuard UZ (@shartnomaAIbot)</b>: B2B shartnomalar marjasini <b>cbu.uz</b> va <b>siat.stat.uz</b> asosida himoyalovchi bot.`,
        "",
        `🆔 Sizning Chat ID: <code>${chatId}</code>`,
        "",
        "<b>Buyruqlar:</b>",
        "• /kurs — Bugungi jonli Markaziy Bank kurslari va INI",
        "• /hisob <code>1000 CNY 18</code> — Tezkor marja va indeksatsiya hisobi (mln so‘m, valyuta, marja %)",
        "• <b>Istalgan shartnoma matnini yuboring</b> — risk auditi qilib beraman!",
      ].join("\n");

      await sendTelegramReply(chatId, text, MAIN_KEYBOARD);
      return NextResponse.json({ ok: true });
    }

    // /kurs
    if (cmd === "/kurs") {
      const cbu = await fetchCbuRatesByDate(null);
      const srcLabel = cbu.source === "LIVE_CBU_API" ? "Jonli CBU.uz API" : "CBU.uz snapshot";
      const rateLines = cbu.rates.map((r) => {
        const arrow = r.diff >= 0 ? "📈" : "📉";
        const sign = r.diff >= 0 ? "+" : "";
        return `${arrow} <b>${r.code}</b>: ${r.rate.toLocaleString("ru-RU")} so‘m (${sign}${r.diff.toFixed(2)})`;
      });

      const text = [
        `💱 <b>Rasmiy valyuta kurslari — ${srcLabel}</b>`,
        `📅 Sana: <b>${cbu.rateDate}</b>`,
        "",
        ...rateLines,
        "",
        `📊 <b>siat.stat.uz</b> yillik INI: <b>${STAT_UZ_INDEX.annualCpiPct}%</b>`,
      ].join("\n");

      await sendTelegramReply(chatId, text, MAIN_KEYBOARD);
      return NextResponse.json({ ok: true });
    }

    // /hisob [mln] [CURRENCY] [margin%]
    if (cmd === "/hisob") {
      const parts = rawText.split(/\s+/).slice(1);
      const mln = Number(parts[0]) > 0 ? Number(parts[0]) : 1000;
      const rawCur = (parts[1] || "CNY").toUpperCase();
      const currency: IndexCurrency =
        rawCur === "USD" || rawCur === "EUR" || rawCur === "TRY" ? rawCur : "CNY";
      const margin = Number(parts[2]) > 0 && Number(parts[2]) < 85 ? Number(parts[2]) : 18;
      const startDate = getSixMonthsAgoIso();

      const [cbuStart, cbuLatest] = await Promise.all([
        fetchCbuRatesByDate(startDate),
        fetchCbuRatesByDate(null),
      ]);
      const startRate = cbuStart.rates.find((r) => r.code === currency)?.rate ?? 1;
      const currentRate = cbuLatest.rates.find((r) => r.code === currency)?.rate ?? startRate;

      const calc = computeContractIndexation({
        contractNumber: "TG-CALC",
        counterpartyName: "Tezkor hisob",
        counterpartyStir: "000000000",
        contractAmountUzs: mln * 1_000_000,
        startDate,
        baseMarginPct: margin,
        currency,
        fxSharePct: 60,
        localCpiSharePct: 40,
        startRate,
        currentRate,
      });

      const text = [
        `🧮 <b>IndexGuard tezkor hisob (${mln} mln so‘m, ${currency}, ${margin}%)</b>`,
        `📅 Davr: ${startDate} → bugun (${calc.monthsElapsed} oy)`,
        `💱 <b>${currency}</b>: ${startRate.toLocaleString("ru-RU")} → ${currentRate.toLocaleString("ru-RU")} so‘m (${calc.fxChangePct >= 0 ? "+" : ""}${calc.fxChangePct}%)`,
        `📊 INI ta’siri: +${calc.cpiPeriodPct}%`,
        "",
        `📉 Marja: <b>${margin}% → ${calc.realMarginPct}%</b>`,
        `⚠️ Tannarx o‘sishi: <b>${calc.weightedCostIncreasePct >= 0 ? "+" : ""}${calc.weightedCostIncreasePct}%</b>`,
        `✅ Tavsiya yangi summa: <b>${fmtUzs(calc.recommendedAmountUzs)}</b> (+${calc.adjustmentPct}%)`,
        "",
        "Rasmiy HMAC-SHA256 imzoli dalolatnomani saytda 1 klikda yarating 👇",
      ].join("\n");

      await sendTelegramReply(chatId, text, MAIN_KEYBOARD);
      return NextResponse.json({ ok: true });
    }

    // Free contract text -> instant Risk Audit
    if (rawText.length >= 20) {
      const parsed = fallbackParseContract(rawText);
      const ex = parsed.extracted;
      const infoLines = [
        ex.contractNumber ? `• Shartnoma: <b>${escapeHtml(ex.contractNumber)}</b>` : null,
        ex.counterpartyName ? `• Kontragent: <b>${escapeHtml(ex.counterpartyName)}</b>` : null,
        ex.counterpartyStir ? `• STIR: <code>${escapeHtml(ex.counterpartyStir)}</code>` : null,
        ex.contractAmountUzs ? `• Summa: <b>${fmtUzs(ex.contractAmountUzs)}</b>` : null,
        ex.currency ? `• Valyuta: <b>${ex.currency}</b> (${ex.fxSharePct ?? 60}%)` : null,
        ex.startDate ? `• Sana: <b>${ex.startDate}</b>` : null,
      ].filter(Boolean) as string[];

      const riskLines = parsed.riskAudit.map((r) => {
        const icon = r.status === "HIGH" ? "🔴" : r.status === "MEDIUM" ? "🟡" : "🟢";
        return `${icon} <b>${escapeHtml(r.title)}</b>\n${escapeHtml(r.detail)}`;
      });

      const text = [
        `🔎 <b>Shartnoma Risk Auditi — IndexGuard</b>`,
        ...(infoLines.length > 0 ? ["", "<b>Ajratib olingan ma’lumotlar:</b>", ...infoLines] : []),
        "",
        "<b>Xavf tahlili:</b>",
        ...riskLines,
      ].join("\n");

      await sendTelegramReply(chatId, text, MAIN_KEYBOARD);
      return NextResponse.json({ ok: true });
    }

    await sendTelegramReply(
      chatId,
      "Buyruqni tanlang: /kurs, /hisob <code>1000 CNY 18</code> yoki shartnoma matnini yuboring.",
      MAIN_KEYBOARD
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("telegram webhook error:", err);
    return NextResponse.json({ ok: true });
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "IndexGuard Telegram Webhook",
    configured: Boolean(process.env.TELEGRAM_BOT_TOKEN),
  });
}
