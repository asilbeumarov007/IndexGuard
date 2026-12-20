interface TelegramUpdate {
  message?: {
    chat?: {
      id?: number;
      username?: string;
      first_name?: string;
    };
    text?: string;
  };
}

interface TelegramResponse<T> {
  ok: boolean;
  result?: T;
  description?: string;
}

export interface InlineKeyboardButton {
  text: string;
  url?: string;
  callback_data?: string;
}

let lastActiveChatId: string | null = null;

export function rememberChatId(chatId: string | number) {
  const val = String(chatId).trim();
  if (val) lastActiveChatId = val;
}

export function getTelegramBotUsername(): string {
  return process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME?.trim() || "shartnomaAIbot";
}

export async function resolveChatId(
  token: string,
  explicitChatId?: string | number | null
): Promise<string | null> {
  if (explicitChatId !== undefined && explicitChatId !== null && String(explicitChatId).trim()) {
    return String(explicitChatId).trim();
  }
  const envChat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (envChat) return envChat;
  if (lastActiveChatId) return lastActiveChatId;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates?limit=20`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as TelegramResponse<TelegramUpdate[]>;
    const updates = json.result ?? [];
    for (let i = updates.length - 1; i >= 0; i--) {
      const id = updates[i]?.message?.chat?.id;
      if (id !== undefined && id !== null) {
        rememberChatId(id);
        return String(id);
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function sendTelegramReply(
  chatId: string | number,
  htmlMessage: string,
  inlineKeyboard?: InlineKeyboardButton[][]
): Promise<{ ok: true } | { ok: false; error: string }> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) {
    return { ok: false, error: "TELEGRAM_BOT_TOKEN serverda sozlanmagan." };
  }

  try {
    const payload: Record<string, unknown> = {
      chat_id: String(chatId),
      text: htmlMessage,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    };
    if (inlineKeyboard && inlineKeyboard.length > 0) {
      payload.reply_markup = { inline_keyboard: inlineKeyboard };
    }

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(6000),
      body: JSON.stringify(payload),
    });

    const json = (await res.json().catch(() => ({}))) as TelegramResponse<unknown>;
    if (!res.ok || !json.ok) {
      return { ok: false, error: json.description || `Telegram HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Telegram tarmoq xatosi",
    };
  }
}

export async function sendIndexGuardTelegram(
  htmlMessage: string,
  explicitChatId?: string | number | null
): Promise<{ ok: true; chatId: string } | { ok: false; error: string; needsStart?: boolean }> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) {
    return {
      ok: false,
      error: "TELEGRAM_BOT_TOKEN serverda sozlanmagan.",
    };
  }

  const chatId = await resolveChatId(token, explicitChatId);
  if (!chatId) {
    const bot = getTelegramBotUsername();
    return {
      ok: false,
      needsStart: true,
      error: `Avval Telegramda @${bot} botiga kirib /start bosing yoki Vercel’da TELEGRAM_CHAT_ID kiriting.`,
    };
  }

  const res = await sendTelegramReply(chatId, htmlMessage);
  if (!res.ok) return res;
  return { ok: true, chatId };
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
