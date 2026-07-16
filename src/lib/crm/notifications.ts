import type { CrmLead } from "@/lib/crm/types";
import { formatLeadMessage } from "@/lib/leads";
import { getTelegramConfig } from "@/config/env";

export async function notifyOwnerAboutLead(lead: CrmLead): Promise<void> {
  const config = getTelegramConfig();

  if (!config) {
    throw new Error("Telegram owner notification is not configured");
  }

  const sourceLabel =
    lead.source === "telegram" ? "Telegram Bot" : "Лендинг";

  const text = [
    `🆕 Новый лид — ${sourceLabel}`,
    "",
    formatLeadMessage(lead.answers),
    "",
    `ID: ${lead.id}`,
    lead.telegramId ? `Telegram ID: ${lead.telegramId}` : null,
    lead.username ? `Username: @${lead.username}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch(
    `https://api.telegram.org/bot${config.botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: config.chatId,
        text,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Telegram owner notification failed: ${response.status}`);
  }

  const result = (await response.json()) as { ok?: boolean };

  if (!result.ok) {
    throw new Error("Telegram owner notification returned not ok");
  }
}
