const CRM_LEADS_URL =
  process.env.CRM_LEADS_API_URL?.trim() ||
  "https://katosik-crm.vercel.app/api/leads";

export type AuditRequestBody = {
  company: string;
  yandexUrl: string;
  contact: string;
  consent: boolean;
  pageUrl?: string | null;
  referrer?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  utmTerm?: string | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readOptionalText(value: unknown): string | null {
  const text = readText(value);
  return text || null;
}

function isYandexMapsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return (
      url.protocol === "https:" &&
      (host === "yandex.ru" ||
        host.endsWith(".yandex.ru") ||
        host === "yandex.com" ||
        host.endsWith(".yandex.com"))
    );
  } catch {
    return false;
  }
}

export function parseAuditRequestBody(
  body: unknown
): { ok: true; data: AuditRequestBody } | { ok: false; error: string } {
  if (!isRecord(body)) {
    return { ok: false, error: "Некорректные данные заявки" };
  }

  const company = readText(body.company);
  const yandexUrl = readText(body.yandexUrl);
  const contact = readText(body.contact);
  const consent = body.consent === true;

  if (!company || company.length < 2) {
    return { ok: false, error: "Укажите название компании" };
  }

  if (!yandexUrl || !isYandexMapsUrl(yandexUrl)) {
    return { ok: false, error: "Укажите корректную ссылку на Яндекс Карты" };
  }

  if (!contact || contact.length < 5) {
    return { ok: false, error: "Укажите Telegram или телефон" };
  }

  if (!consent) {
    return { ok: false, error: "Необходимо согласие на обработку персональных данных" };
  }

  return {
    ok: true,
    data: {
      company,
      yandexUrl,
      contact,
      consent,
      pageUrl: readOptionalText(body.pageUrl),
      referrer: readOptionalText(body.referrer),
      utmSource: readOptionalText(body.utmSource),
      utmMedium: readOptionalText(body.utmMedium),
      utmCampaign: readOptionalText(body.utmCampaign),
      utmContent: readOptionalText(body.utmContent),
      utmTerm: readOptionalText(body.utmTerm),
    },
  };
}

export async function forwardAuditRequestToCrm(
  data: AuditRequestBody
): Promise<{ ok: true; id: string } | { ok: false; status: number; error: string }> {
  const apiSecret = process.env.LEADS_API_SECRET?.trim();

  if (!apiSecret) {
    return {
      ok: false,
      status: 503,
      error: "Отправка заявок временно недоступна. Попробуйте позже.",
    };
  }

  const response = await fetch(CRM_LEADS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiSecret,
    },
    body: JSON.stringify(data),
  });

  const rawBody = await response.text();
  let payload: { ok?: boolean; id?: string; error?: string } = {};

  try {
    payload = JSON.parse(rawBody) as { ok?: boolean; id?: string; error?: string };
  } catch {
    console.error("CRM returned non-JSON response", {
      status: response.status,
      body: rawBody.slice(0, 500),
    });
    return {
      ok: false,
      status: 502,
      error: "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в Telegram.",
    };
  }

  if (!response.ok || !payload.ok) {
    return {
      ok: false,
      status: response.status >= 400 ? response.status : 502,
      error:
        payload.error?.trim() ||
        "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в Telegram.",
    };
  }

  return { ok: true, id: String(payload.id ?? "") };
}
