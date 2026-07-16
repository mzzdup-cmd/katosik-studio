import TelegramBot from "node-telegram-bot-api";
import { getTelegramBotToken } from "@/config/env";

let botInstance: TelegramBot | null = null;

export function getTelegramBot(): TelegramBot {
  const token = getTelegramBotToken();

  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN is not configured");
  }

  if (!botInstance) {
    botInstance = new TelegramBot(token, {
      polling: false,
    });
  }

  return botInstance;
}

export function resetTelegramBotForTests(): void {
  botInstance = null;
}
