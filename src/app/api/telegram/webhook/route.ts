import { NextResponse } from "next/server";
import type TelegramBot from "node-telegram-bot-api";
import { processTelegramUpdate } from "@/bot/process-update";
import { getTelegramBot } from "@/bot/bot";
import { getTelegramWebhookSecret } from "@/config/env";
import { isFirebaseAdminConfigured } from "@/lib/firebase-admin";

export const runtime = "nodejs";

function isAuthorized(request: Request): boolean {
  const secret = getTelegramWebhookSecret();

  if (!secret) {
    return process.env.NODE_ENV !== "production";
  }

  return request.headers.get("x-telegram-bot-api-secret-token") === secret;
}

export async function POST(request: Request) {
  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured" },
      { status: 503 }
    );
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let update: TelegramBot.Update;

  try {
    update = (await request.json()) as TelegramBot.Update;
  } catch {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  try {
    const bot = getTelegramBot();
    await processTelegramUpdate(bot, update);
  } catch {
    return NextResponse.json(
      { error: "Failed to process update" },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
