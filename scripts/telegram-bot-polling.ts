import TelegramBot from "node-telegram-bot-api";
import { processTelegramUpdate } from "../src/bot/process-update";
import { getTelegramBotToken } from "../src/config/env";

async function main() {
  const token = getTelegramBotToken();

  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN is not configured");
  }

  const bot = new TelegramBot(token, { polling: true });

  bot.on("polling_error", (error) => {
    process.stderr.write(`${error.message}\n`);
  });

  bot.on("message", async (message) => {
    await processTelegramUpdate(bot, { message, update_id: message.message_id });
  });

  bot.on("callback_query", async (callbackQuery) => {
    await processTelegramUpdate(bot, {
      update_id: callbackQuery.id,
      callback_query: callbackQuery,
    });
  });

  process.stdout.write("Telegram bot polling started\n");
}

main().catch((error: Error) => {
  process.stderr.write(`${error.message}\n`);
  process.exit(1);
});
