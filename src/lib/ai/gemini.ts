import type { IndexCurrency } from "@/lib/opendata/cbu-stat";

export interface ExtractedContract {
  contractNumber?: string;
  counterpartyName?: string;
  counterpartyStir?: string;
  contractAmountUzs?: number;
  startDate?: string;
  currency?: IndexCurrency;
  fxSharePct?: number;
  baseMarginPct?: number;
}

export interface RiskAuditItem {
  title: string;
  status: "HIGH" | "MEDIUM" | "OK";
  detail: string;
}

interface GeminiResponsePayload {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

function getEndpoint(apiKey: string, model = "gemini-2.5-flash"): string {
  if (apiKey.startsWith("AQ.")) {
    return `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  }
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
}

export async function callGeminiText(
  systemPrompt: string,
  userText: string
): Promise<{ ok: true; text: string; provider: "GEMINI_LIVE" } | { ok: false; reason: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, reason: "GEMINI_API_KEY sozlanmagan (deterministik rejim ishlatildi)." };
  }

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const url = getEndpoint(apiKey, model);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: userText }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 1200,
        },
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      return {
        ok: false,
        reason:
          res.status === 403
            ? "Vertex AI (aiplatform.googleapis.com) bu Google Cloud loyihada hali yoqilmagan (403). Deterministik rejim ishlatildi."
            : `Gemini HTTP ${res.status}: ${errBody.slice(0, 140)}`,
      };
    }

    const json = (await res.json()) as GeminiResponsePayload;
    const text = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) {
      return { ok: false, reason: "Gemini bo‘sh javob qaytardi." };
    }
    return { ok: true, text, provider: "GEMINI_LIVE" };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : "Gemini tarmoq xatosi",
    };
  }
}

export async function callGeminiJson<T>(
  systemPrompt: string,
  userText: string
): Promise<{ ok: true; data: T; provider: "GEMINI_LIVE" } | { ok: false; reason: string }> {
  const res = await callGeminiText(
    `${systemPrompt}\n\nMUHIM: Faqat toza JSON obyekt qaytaring. Markdown \`\`\`json teglari ishlatmang.`,
    userText
  );
  if (!res.ok) return res;

  try {
    const cleaned = res.text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    return { ok: true, data: JSON.parse(cleaned) as T, provider: "GEMINI_LIVE" };
  } catch {
    return { ok: false, reason: "Gemini JSON javobini o‘qib bo‘lmadi." };
  }
}

export function fallbackParseContract(rawText: string): {
  extracted: ExtractedContract;
  riskAudit: RiskAuditItem[];
} {
  const lower = rawText.toLowerCase();

  // Contract number
  const cnMatch =
    rawText.match(/(?:SH[-/\s]?\d{4}[-/\s]?\d+|№\s*([A-Za-z0-9\-/]+))/i);
  const contractNumber = cnMatch ? cnMatch[0].replace(/^№\s*/, "").trim() : undefined;

  // 9-digit STIR/INN
  const stirMatch = rawText.match(/(?:STIR|INN|ИНН)\s*[:№]?\s*(\d{9})/i) || rawText.match(/\b(3\d{8})\b/);
  const counterpartyStir = stirMatch ? stirMatch[1] : undefined;

  // Counterparty name
  const cpMatch =
    rawText.match(/[«"“]([^»"”]{3,60})[»"”]\s*(?:MChJ|XK|OOO|AO|AJ|YaTT|МЧЖ|ООО)/i) ||
    rawText.match(/([A-Z][A-Za-z0-9\s\-]{2,40}\s(?:MChJ|XK|OOO))/);
  const counterpartyName = cpMatch ? cpMatch[0].trim() : undefined;

  // Amount in UZS
  let contractAmountUzs: number | undefined;
  const mlrdMatch = rawText.match(/(\d+(?:[.,]\d+)?)\s*(?:mlrd|milliard|млрд)/i);
  const mlnMatch = rawText.match(/(\d+(?:[.,]\d+)?)\s*(?:mln|million|млн)/i);
  const rawBigMatch = rawText.match(/\b(\d{1,3}(?:[\s\u00A0]\d{3}){2,4})\s*(?:so['‘`]?m|UZS|сум)/i);
  if (mlrdMatch) {
    contractAmountUzs = Math.round(Number(mlrdMatch[1].replace(",", ".")) * 1_000_000_000);
  } else if (mlnMatch) {
    contractAmountUzs = Math.round(Number(mlnMatch[1].replace(",", ".")) * 1_000_000);
  } else if (rawBigMatch) {
    contractAmountUzs = Number(rawBigMatch[1].replace(/[\s\u00A0]/g, ""));
  }

  // Date
  let startDate: string | undefined;
  const isoMatch = rawText.match(/\b(202[0-6]-\d{2}-\d{2})\b/);
  const dmyMatch = rawText.match(/\b(\d{2})[.](\d{2})[.](202[0-6])\b/);
  if (isoMatch) {
    startDate = isoMatch[1];
  } else if (dmyMatch) {
    startDate = `${dmyMatch[3]}-${dmyMatch[2]}-${dmyMatch[1]}`;
  }

  // Currency
  let currency: IndexCurrency | undefined;
  if (/\bCNY\b|yuan|юан/i.test(rawText)) currency = "CNY";
  else if (/\bEUR\b|evro|евро/i.test(rawText)) currency = "EUR";
  else if (/\bTRY\b|lira|лир/i.test(rawText)) currency = "TRY";
  else if (/\bUSD\b|dollar|доллар/i.test(rawText)) currency = "USD";

  // FX Share %
  const fxMatch = rawText.match(/(\d{2,3})\s*%\s*(?:import|valyut|CNY|USD|EUR|TRY|valyuta)/i);
  const fxSharePct = fxMatch ? Math.min(100, Math.max(0, Number(fxMatch[1]))) : currency ? 60 : undefined;

  // Risk Audit (deterministic legal clause detection)
  const hasIndexation = /indeksats|индексац|qayta\s*ko['‘`]?rib\s*chiq|cbu\.uz|markaziy\s*bank/i.test(lower);
  const hasInflation = /inflyats|инфляц|stat\.uz|\bini\b|ипц/i.test(lower);
  const hasForceMajeure = /fors[\-\s]?major|форс[\-\s]?мажор|bartaraf\s*etib\s*bo['‘`]?lmas/i.test(lower);

  const riskAudit: RiskAuditItem[] = [
    {
      title: "Valyuta kursi indeksatsiya bandi",
      status: hasIndexation ? "OK" : "HIGH",
      detail: hasIndexation
        ? "Shartnoma matnida kurs o‘zgarishiga havola topildi — cbu.uz sanasi va formulasini aniqlashtirish tavsiya etiladi."
        : "Shartnomada valyuta kursi o‘sganda narxni qayta ko‘rib chiqish bandi YO‘Q. Barcha kurs riski yetkazib beruvchi zimmasida qolmoqda!",
    },
    {
      title: "Inflyatsiya (siat.stat.uz INI) himoyasi",
      status: hasInflation ? "OK" : "MEDIUM",
      detail: hasInflation
        ? "Mahalliy inflyatsiya bo‘yicha eslatma mavjud."
        : "Yillik INI (9.8%) bo‘yicha narx tuzatish sharti kiritilmagan. 6–12 oylik shartnomalarda sof marja yeyilishi mumkin.",
    },
    {
      title: "Fors-major / bozor shoki sharti",
      status: hasForceMajeure ? "OK" : "MEDIUM",
      detail: hasForceMajeure
        ? "Fors-major qismi mavjud — biroq oddiy kurs o‘sishi odatda fors-major hisoblanmaydi, shu sabab 4.3-Indeksatsiya bandi zarur."
        : "Fors-major yoki keskin bozor o‘zgarishi mexanizmi ko‘rinmadi. 4.3-Indeksatsiya bandini qo‘shish tavsiya etiladi.",
    },
  ];

  return {
    extracted: {
      contractNumber,
      counterpartyName,
      counterpartyStir,
      contractAmountUzs,
      startDate,
      currency,
      fxSharePct,
      baseMarginPct: 18,
    },
    riskAudit,
  };
}

export interface NegotiationLetterParams {
  documentId: string;
  contractNumber: string;
  counterpartyName: string;
  currency: IndexCurrency;
  startDate: string;
  startRate: number;
  currentRate: number;
  annualCpiPct: number;
  oldAmountUzs: number;
  newAmountUzs: number;
  deltaUzs: number;
  deltaPct: number;
  verifyUrl: string;
  language: "uz" | "ru";
}

function fmtUzs(v: number): string {
  return `${Math.round(v).toLocaleString("ru-RU")} so‘m`;
}

export function fallbackNegotiationLetter(p: NegotiationLetterParams): string {
  if (p.language === "ru") {
    return [
      `Руководству ${p.counterpartyName}`,
      `Исх. № ${p.documentId} к договору ${p.contractNumber} от ${p.startDate}`,
      "",
      `Уважаемые партнёры!`,
      "",
      `Благодарим вас за сотрудничество. В соответствии с открытыми официальными данными Центрального банка Республики Узбекистан (cbu.uz) и Агентства статистики (siat.stat.uz) за период с ${p.startDate} по текущую дату произошли существенные макроэкономические изменения:`,
      `• Официальный курс ${p.currency}/UZS: ${p.startRate.toLocaleString("ru-RU")} → ${p.currentRate.toLocaleString("ru-RU")} сум;`,
      `• Официальная годовая инфляция (ИПЦ, siat.stat.uz): ${p.annualCpiPct}%.`,
      "",
      `Для сохранения качества поставок и стабильного исполнения договора предлагаем согласовать индексацию суммы договора ${p.contractNumber}:`,
      `• Первоначальная сумма: ${Math.round(p.oldAmountUzs).toLocaleString("ru-RU")} сум;`,
      `• Размер корректировки: +${Math.round(p.deltaUzs).toLocaleString("ru-RU")} сум (+${p.deltaPct}%);`,
      `• Новая сумма договора: ${Math.round(p.newAmountUzs).toLocaleString("ru-RU")} сум.`,
      "",
      `Расчёт криптографически подписан (HMAC-SHA256) и доступен для независимой проверки по ссылке:`,
      p.verifyUrl,
      "",
      `С уважением,`,
      `Руководство компании`,
    ].join("\n");
  }

  return [
    `${p.counterpartyName} rahbariyatiga`,
    `Chiqish № ${p.documentId} (${p.startDate} sanadagi ${p.contractNumber}-sonli shartnoma bo‘yicha)`,
    "",
    `Hurmatli hamkorlar!`,
    "",
    `O‘zaro samarali hamkorligimiz uchun minnatdorchilik bildiramiz. O‘zbekiston Respublikasi Markaziy Banki (cbu.uz) va Statistika agentligi (siat.stat.uz) rasmiy ochiq ma’lumotlariga ko‘ra, ${p.startDate} sanasidan bugungi kunga qadar quyidagi o‘zgarishlar qayd etildi:`,
    `• ${p.currency}/UZS rasmiy kursi: ${p.startRate.toLocaleString("ru-RU")} → ${p.currentRate.toLocaleString("ru-RU")} so‘m;`,
    `• Yillik iste’mol narxlari indeksi (INI, siat.stat.uz): ${p.annualCpiPct}%.`,
    "",
    `Yetkazib berish uzluksizligi va sifatini saqlab qolish maqsadida ${p.contractNumber}-sonli shartnoma summasini quyidagi asoslangan miqdorda indeksatsiya qilishni taklif etamiz:`,
    `• Asl shartnoma summasi: ${fmtUzs(p.oldAmountUzs)};`,
    `• Indeksatsiya qo‘shimchasi: +${fmtUzs(p.deltaUzs)} (+${p.deltaPct}%);`,
    `• Yangi kelishiladigan summa: ${fmtUzs(p.newAmountUzs)}.`,
    "",
    `Mazkur hisob-kitob HMAC-SHA256 algoritmi bilan himoyalangan. Uni istalgan vaqtda mustaqil tekshirishingiz mumkin:`,
    p.verifyUrl,
    "",
    `Hurmat bilan,`,
    `Korxona rahbariyati`,
  ].join("\n");
}
