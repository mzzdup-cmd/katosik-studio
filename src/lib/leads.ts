import type { LeadAnswers } from "@/lib/crm/types";

export type AuditLeadPayload = {
  companyName: string;
  yandexMapsUrl: string;
  contact: string;
  consent: true;
};

export type LeadPayload = LeadAnswers;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function isYandexMapsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "yandex.ru" ||
        url.hostname.endsWith(".yandex.ru") ||
        url.hostname === "yandex.com" ||
        url.hostname.endsWith(".yandex.com"))
    );
  } catch {
    return false;
  }
}

export function parseLeadPayload(
  body: unknown
): { ok: true; data: LeadPayload } | { ok: false; error: string } {
  if (!isRecord(body)) {
    return { ok: false, error: "Некорректные данные заявки" };
  }

  const companyName = requiredText(body.companyName);
  const yandexMapsUrl = requiredText(body.yandexMapsUrl);
  const contact = requiredText(body.contact);

  if (!companyName) {
    return { ok: false, error: "Укажите название компании" };
  }

  if (!yandexMapsUrl || !isYandexMapsUrl(yandexMapsUrl)) {
    return { ok: false, error: "Укажите корректную ссылку на Яндекс Карты" };
  }

  if (!contact || contact.length < 5) {
    return { ok: false, error: "Укажите Telegram или телефон" };
  }

  if (body.consent !== true) {
    return { ok: false, error: "Необходимо согласие на обработку данных" };
  }

  return {
    ok: true,
    data: {
      business: "offline",
      businessLabel: companyName,
      concern: yandexMapsUrl,
      hasWebsite: "no",
      hasTelegram: contact.includes("@") ? "yes" : "no",
      contactTelegram: contact,
      requestType: "audit",
      companyName,
      yandexMapsUrl,
      contact,
    },
  };
}

export function formatLeadMessage(lead: LeadPayload): string {
  if (lead.requestType === "audit") {
    return [
      "🆕 Заявка на бесплатный аудит — KATOSIK STUDIO",
      "",
      `Компания: ${lead.companyName ?? lead.businessLabel}`,
      `Яндекс Карты: ${lead.yandexMapsUrl ?? lead.concern}`,
      `Контакт: ${lead.contact ?? lead.contactTelegram}`,
    ].join("\n");
  }

  const website = lead.hasWebsite === "yes" ? "Да" : "Нет";
  const telegram = lead.hasTelegram === "yes" ? "Да" : "Нет";

  return [
    "🆕 Новая заявка — KATOSIK STUDIO",
    "",
    `Бизнес: ${lead.businessLabel}`,
    `Беспокоит: ${lead.concern}`,
    `Сайт: ${website}`,
    `Telegram (есть): ${telegram}`,
    `Контакт: ${lead.contactTelegram}`,
  ].join("\n");
}
