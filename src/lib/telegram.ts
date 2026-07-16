import type { TelegramConfig } from "@/config/env";
import { formatLeadMessage, type LeadPayload } from "@/lib/leads";

export async function sendLeadToTelegram(
  lead: LeadPayload,
  config: TelegramConfig
): Promise<void> {
  const response = await fetch(
    `https://api.telegram.org/bot${config.botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: config.chatId,
        text: formatLeadMessage(lead),
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Telegram API error: ${response.status}`);
  }

  const result = (await response.json()) as { ok?: boolean };

  if (!result.ok) {
    throw new Error("Telegram API returned not ok");
  }
}
