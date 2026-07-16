import type TelegramBot from "node-telegram-bot-api";
import type { LeadAnswers } from "@/lib/crm/types";
import type { BotState } from "@/bot/fsm/states";

export type TelegramUser = {
  id: number;
  username?: string;
  first_name?: string;
};

export type BotSessionSnapshot = {
  telegramId: string;
  username: string | null;
  firstName: string | null;
  state: BotState;
  answers: Partial<LeadAnswers>;
};

export type BotContext = {
  bot: TelegramBot;
  chatId: number;
  telegramId: string;
  user: TelegramUser;
  messageId?: number;
  text?: string;
  callbackData?: string;
  session: BotSessionSnapshot;
};

export type BotHandlerResult = {
  session: BotSessionSnapshot;
  handled: boolean;
};
