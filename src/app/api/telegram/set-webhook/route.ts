import { NextResponse } from "next/server";
import { getAppBaseUrl, getTelegramBotToken, getTelegramWebhookSecret } from "@/config/env";

export const runtime = "nodejs";

function isSetupAuthorized(request: Request): boolean {
  const setupSecret = process.env.TELEGRAM_SETUP_SECRET?.trim();
  const providedSecret = request.headers.get("x-setup-secret");

  if (!setupSecret) {
    return process.env.NODE_ENV !== "production";
  }

  return providedSecret === setupSecret;
}

export async function POST(request: Request) {
  if (!isSetupAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = getTelegramBotToken();
  const baseUrl = getAppBaseUrl();
  const webhookSecret = getTelegramWebhookSecret();

  if (!token || !baseUrl) {
    return NextResponse.json(
      { error: "TELEGRAM_BOT_TOKEN or app URL is not configured" },
      { status: 503 }
    );
  }

  const webhookUrl = `${baseUrl.replace(/\/$/, "")}/api/telegram/webhook`;

  const body: Record<string, unknown> = {
    url: webhookUrl,
    allowed_updates: ["message", "callback_query"],
  };

  if (webhookSecret) {
    body.secret_token = webhookSecret;
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/setWebhook`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  const result = (await response.json()) as { ok?: boolean; description?: string };

  if (!response.ok || !result.ok) {
    return NextResponse.json(
      { error: result.description ?? "Failed to set webhook" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, webhookUrl });
}
