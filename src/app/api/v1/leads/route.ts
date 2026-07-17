import { NextResponse } from "next/server";
import { getTelegramConfig } from "@/config/env";
import { createCrmLead, isCrmLeadsAvailable } from "@/lib/crm/leads";
import { notifyOwnerAboutLead } from "@/lib/crm/notifications";
import { parseLeadPayload, type LeadPayload } from "@/lib/leads";
import { sendLeadToTelegram } from "@/lib/telegram";

async function createLeadInExternalCrm(data: LeadPayload) {
  const crmUrl = process.env.CRM_LEADS_API_URL?.trim();
  const apiSecret = process.env.LEADS_API_SECRET?.trim();

  if (!crmUrl) {
    return null;
  }

  const response = await fetch(crmUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiSecret
        ? {
            "x-api-key": apiSecret,
            authorization: `Bearer ${apiSecret}`,
          }
        : {}),
    },
    body: JSON.stringify(data),
  });

  const payload = (await response.json()) as { ok?: boolean; id?: string; error?: string };

  if (!response.ok) {
    throw new Error(payload.error ?? "CRM request failed");
  }

  return payload;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Некорректный формат запроса" },
      { status: 400 }
    );
  }

  const parsed = parseLeadPayload(body);

  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const telegramConfig = getTelegramConfig();
  const externalCrmUrl = process.env.CRM_LEADS_API_URL?.trim();

  if (externalCrmUrl) {
    try {
      const result = await createLeadInExternalCrm(parsed.data);

      if (telegramConfig) {
        await sendLeadToTelegram(parsed.data, telegramConfig);
      }

      return NextResponse.json({ ok: true, id: result?.id });
    } catch {
      return NextResponse.json(
        { error: "Не удалось отправить заявку" },
        { status: 502 }
      );
    }
  }

  if (!isCrmLeadsAvailable()) {
    if (!telegramConfig) {
      return NextResponse.json(
        { error: "Отправка заявок временно недоступна" },
        { status: 503 }
      );
    }

    try {
      await sendLeadToTelegram(parsed.data, telegramConfig);
    } catch {
      return NextResponse.json(
        { error: "Не удалось отправить заявку" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  try {
    const lead = await createCrmLead({
      source: "landing",
      answers: parsed.data,
    });

    if (telegramConfig) {
      await notifyOwnerAboutLead(lead);
    }
  } catch {
    return NextResponse.json(
      { error: "Не удалось отправить заявку" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
