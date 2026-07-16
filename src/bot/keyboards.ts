import type TelegramBot from "node-telegram-bot-api";
import {
  QUIZ_BUSINESS_OPTIONS,
  QUIZ_CONCERNS_BY_BUSINESS,
} from "@/config/quiz-questions";
import type { BusinessType, YesNo } from "@/lib/crm/types";
import type { BotState } from "@/bot/fsm/states";

function optionKeyboard(options: { id: string; label: string }[]) {
  return {
    reply_markup: {
      inline_keyboard: options.map((option) => [
        {
          text: option.label,
          callback_data: option.id,
        },
      ]),
    },
  } satisfies TelegramBot.SendMessageOptions;
}

export function getKeyboardForState(
  state: BotState,
  business?: BusinessType
): TelegramBot.SendMessageOptions | undefined {
  switch (state) {
    case "quiz_business":
      return optionKeyboard(
        QUIZ_BUSINESS_OPTIONS.map((option) => ({
          id: `business:${option.id}`,
          label: option.label,
        }))
      );

    case "quiz_concern":
      if (!business) {
        return undefined;
      }

      return optionKeyboard(
        QUIZ_CONCERNS_BY_BUSINESS[business].map((concern, index) => ({
          id: `concern:${index}`,
          label: concern,
        }))
      );

    case "quiz_website":
    case "quiz_has_telegram":
      return optionKeyboard([
        { id: "yes", label: "Да" },
        { id: "no", label: "Нет" },
      ]);

    default:
      return undefined;
  }
}

export function parseBusinessCallback(data: string): BusinessType | null {
  if (!data.startsWith("business:")) {
    return null;
  }

  const value = data.replace("business:", "") as BusinessType;
  return QUIZ_BUSINESS_OPTIONS.some((option) => option.id === value)
    ? value
    : null;
}

export function parseConcernCallback(
  data: string,
  business: BusinessType
): string | null {
  if (!data.startsWith("concern:")) {
    return null;
  }

  const index = Number(data.replace("concern:", ""));
  const concerns = QUIZ_CONCERNS_BY_BUSINESS[business];

  if (!Number.isInteger(index) || index < 0 || index >= concerns.length) {
    return null;
  }

  return concerns[index] ?? null;
}

export function parseYesNoCallback(data: string): YesNo | null {
  return data === "yes" || data === "no" ? data : null;
}

export function normalizeTelegramContact(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  const normalized = trimmed.startsWith("@") ? trimmed : `@${trimmed}`;

  if (!/^@[a-zA-Z0-9_]{5,32}$/.test(normalized)) {
    return null;
  }

  return normalized;
}
