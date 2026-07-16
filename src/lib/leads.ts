export type BusinessType = "marketplace" | "online" | "offline";
export type YesNo = "yes" | "no";

export type LeadPayload = {
  business: BusinessType;
  businessLabel: string;
  concern: string;
  hasWebsite: YesNo;
  hasTelegram: YesNo;
  contactTelegram: string;
};

const BUSINESS_TYPES: BusinessType[] = ["marketplace", "online", "offline"];
const YES_NO: YesNo[] = ["yes", "no"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBusinessType(value: unknown): value is BusinessType {
  return typeof value === "string" && BUSINESS_TYPES.includes(value as BusinessType);
}

function isYesNo(value: unknown): value is YesNo {
  return typeof value === "string" && YES_NO.includes(value as YesNo);
}

export function parseLeadPayload(
  body: unknown
): { ok: true; data: LeadPayload } | { ok: false; error: string } {
  if (!isRecord(body)) {
    return { ok: false, error: "Некорректные данные заявки" };
  }

  const business = body.business;
  const businessLabel = body.businessLabel;
  const concern = body.concern;
  const hasWebsite = body.hasWebsite;
  const hasTelegram = body.hasTelegram;
  const contactTelegram = body.contactTelegram;

  if (!isBusinessType(business)) {
    return { ok: false, error: "Укажите тип бизнеса" };
  }

  if (typeof businessLabel !== "string" || !businessLabel.trim()) {
    return { ok: false, error: "Укажите тип бизнеса" };
  }

  if (typeof concern !== "string" || !concern.trim()) {
    return { ok: false, error: "Укажите, что беспокоит" };
  }

  if (!isYesNo(hasWebsite)) {
    return { ok: false, error: "Укажите, есть ли сайт" };
  }

  if (!isYesNo(hasTelegram)) {
    return { ok: false, error: "Укажите, есть ли Telegram" };
  }

  if (typeof contactTelegram !== "string" || !contactTelegram.trim()) {
    return { ok: false, error: "Укажите Telegram для связи" };
  }

  return {
    ok: true,
    data: {
      business,
      businessLabel: businessLabel.trim(),
      concern: concern.trim(),
      hasWebsite,
      hasTelegram,
      contactTelegram: contactTelegram.trim(),
    },
  };
}

export function formatLeadMessage(lead: LeadPayload): string {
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
