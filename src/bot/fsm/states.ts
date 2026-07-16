import type { BotSessionState } from "@/lib/crm/types";

export const BOT_STATES = {
  IDLE: "idle",
  QUIZ_BUSINESS: "quiz_business",
  QUIZ_CONCERN: "quiz_concern",
  QUIZ_WEBSITE: "quiz_website",
  QUIZ_HAS_TELEGRAM: "quiz_has_telegram",
  QUIZ_CONTACT: "quiz_contact",
  COMPLETED: "completed",
} as const satisfies Record<string, BotSessionState>;

export type BotState = BotSessionState;

export const QUIZ_FLOW: BotState[] = [
  BOT_STATES.QUIZ_BUSINESS,
  BOT_STATES.QUIZ_CONCERN,
  BOT_STATES.QUIZ_WEBSITE,
  BOT_STATES.QUIZ_HAS_TELEGRAM,
  BOT_STATES.QUIZ_CONTACT,
];

export function getNextQuizState(current: BotState): BotState | null {
  const index = QUIZ_FLOW.indexOf(current);

  if (index === -1 || index === QUIZ_FLOW.length - 1) {
    return null;
  }

  return QUIZ_FLOW[index + 1] ?? null;
}

export function isQuizState(state: BotState): boolean {
  return QUIZ_FLOW.includes(state);
}
