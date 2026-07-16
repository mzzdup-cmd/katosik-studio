import type TelegramBot from "node-telegram-bot-api";
import { getFeatureByCommand, getFeatureByState } from "@/bot/features/registry";
import { quizFeature } from "@/bot/features/quiz";
import { BOT_STATES, isQuizState } from "@/bot/fsm/states";
import { BOT_MESSAGES, formatLeadStatusMessage } from "@/bot/messages";
import type { BotContext, BotSessionSnapshot, TelegramUser } from "@/bot/types";
import { getBotSession, saveBotSession } from "@/lib/crm/bot-sessions";
import { getLatestCrmLeadByTelegramId } from "@/lib/crm/leads";

function createDefaultSession(user: TelegramUser): BotSessionSnapshot {
  return {
    telegramId: String(user.id),
    username: user.username ?? null,
    firstName: user.first_name ?? null,
    state: BOT_STATES.IDLE,
    answers: {},
  };
}

async function loadSession(user: TelegramUser): Promise<BotSessionSnapshot> {
  const existing = await getBotSession(String(user.id));

  if (!existing) {
    return createDefaultSession(user);
  }

  return {
    telegramId: existing.telegramId,
    username: existing.username,
    firstName: existing.firstName,
    state: existing.state as BotSessionSnapshot["state"],
    answers: existing.answers,
  };
}

function buildContext(
  bot: TelegramBot,
  user: TelegramUser,
  chatId: number,
  session: BotSessionSnapshot,
  input: {
    text?: string;
    callbackData?: string;
    messageId?: number;
  }
): BotContext {
  return {
    bot,
    chatId,
    telegramId: String(user.id),
    user,
    session,
    text: input.text,
    callbackData: input.callbackData,
    messageId: input.messageId,
  };
}

async function handleStatusCommand(ctx: BotContext): Promise<void> {
  const lead = await getLatestCrmLeadByTelegramId(ctx.telegramId);

  if (!lead) {
    await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.statusEmpty);
    return;
  }

  await ctx.bot.sendMessage(
    ctx.chatId,
    [
      "Статус вашей заявки:",
      `ID: ${lead.id}`,
      `Статус: ${formatLeadStatusMessage(lead.status)}`,
      `Создана: ${lead.createdAt.toLocaleString("ru-RU")}`,
    ].join("\n")
  );
}

async function handleHelpCommand(ctx: BotContext): Promise<void> {
  await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.help);
}

async function handleCommand(ctx: BotContext, command: string): Promise<void> {
  if (command === "/help") {
    await handleHelpCommand(ctx);
    return;
  }

  if (command === "/status") {
    await handleStatusCommand(ctx);
    return;
  }

  const feature = getFeatureByCommand(command);

  if (feature?.handleCommand) {
    await feature.handleCommand(ctx);
    return;
  }

  await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.statusUnavailable);
}

export async function processTelegramUpdate(
  bot: TelegramBot,
  update: TelegramBot.Update
): Promise<void> {
  const message = update.message ?? update.callback_query?.message;
  const user = update.message?.from ?? update.callback_query?.from;

  if (!message || !user) {
    return;
  }

  const chatId = message.chat.id;
  const session = await loadSession(user);

  const ctx = buildContext(bot, user, chatId, session, {
    text: update.message?.text,
    callbackData: update.callback_query?.data,
    messageId: message.message_id,
  });

  if (update.callback_query?.id) {
    await bot.answerCallbackQuery(update.callback_query.id);
  }

  const text = update.message?.text?.trim() ?? "";
  const command = text.split(/\s+/)[0]?.toLowerCase();

  if (command?.startsWith("/")) {
    await handleCommand(ctx, command);
    return;
  }

  if (isQuizState(session.state) || session.state === BOT_STATES.COMPLETED) {
    const feature = getFeatureByState(session.state) ?? quizFeature;

    if (feature.handleState) {
      await feature.handleState(ctx);
      return;
    }
  }

  if (session.state === BOT_STATES.IDLE) {
    await quizFeature.handleCommand?.(ctx);
    return;
  }

  await saveBotSession({
    telegramId: session.telegramId,
    username: session.username,
    firstName: session.firstName,
    state: session.state,
    answers: session.answers,
  });

  await bot.sendMessage(chatId, BOT_MESSAGES.invalidChoice);
  await quizFeature.handleState?.(ctx);
}
