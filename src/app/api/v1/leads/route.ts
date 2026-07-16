import { NextResponse } from "next/server";
import { getTelegramConfig } from "@/config/env";
import { parseLeadPayload } from "@/lib/leads";
import { sendLeadToTelegram } from "@/lib/telegram";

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
