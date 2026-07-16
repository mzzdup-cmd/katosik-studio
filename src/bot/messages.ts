import {
  QUIZ_BUSINESS_OPTIONS,
  QUIZ_CONCERNS_BY_BUSINESS,
  QUIZ_YES_NO_LABELS,
} from "@/config/quiz-questions";
import type { BusinessType, YesNo } from "@/lib/crm/types";
import type { BotState } from "@/bot/fsm/states";

export const BOT_MESSAGES = {
  welcome:
    "KATOSIK STUDIO — бесплатная мини-диагностика бизнеса.\n\nОтветьте на несколько вопросов — мы покажем, с чего стоит начать.",
  resume: "Продолжаем заполнение анкеты.",
  quizBusiness: "Какой у вас бизнес?",
  quizConcern: "Что сейчас беспокоит больше всего?",
  quizWebsite: "Есть ли сайт?",
  quizHasTelegram: "Есть ли Telegram?",
  quizContact: "Как с вами связаться?\n\nУкажите ваш Telegram (@username).",
  invalidChoice: "Выберите один из вариантов ниже или продолжите текущий шаг.",
  invalidContact:
    "Укажите Telegram для связи — например, @username или username.",
  thankYou:
    "Спасибо!\n\nМы получили вашу заявку.\nВ ближайшее время свяжемся с вами в Telegram.",
  submitError:
    "Не удалось отправить заявку. Попробуйте позже или напишите /start.",
  help:
    "Доступные команды:\n/start — начать диагностику\n/status — статус заявки\n/help — помощь",
  statusEmpty: "У вас пока нет заявок. Начните диагностику: /start",
  statusUnavailable: "Проверка статуса скоро будет доступна.",
} as const;

export function formatLeadStatusMessage(status: string): string {
  const labels: Record<string, string> = {
    new: "Новая",
    in_progress: "В работе",
    done: "Завершена",
    archived: "В архиве",
  };

  return labels[status] ?? status;
}

export function getBusinessLabel(businessId: BusinessType): string {
  return (
    QUIZ_BUSINESS_OPTIONS.find((option) => option.id === businessId)?.label ??
    businessId
  );
}

export function getConcernsForBusiness(business: BusinessType): string[] {
  return QUIZ_CONCERNS_BY_BUSINESS[business];
}

export function formatYesNo(value: YesNo): string {
  return QUIZ_YES_NO_LABELS[value];
}

export function getStepPrompt(state: BotState): string {
  switch (state) {
    case "quiz_business":
      return BOT_MESSAGES.quizBusiness;
    case "quiz_concern":
      return BOT_MESSAGES.quizConcern;
    case "quiz_website":
      return BOT_MESSAGES.quizWebsite;
    case "quiz_has_telegram":
      return BOT_MESSAGES.quizHasTelegram;
    case "quiz_contact":
      return BOT_MESSAGES.quizContact;
    default:
      return BOT_MESSAGES.welcome;
  }
}
