import { BOT_STATES, QUIZ_FLOW, getNextQuizState } from "@/bot/fsm/states";
import {
  getKeyboardForState,
  normalizeTelegramContact,
  parseBusinessCallback,
  parseConcernCallback,
  parseYesNoCallback,
} from "@/bot/keyboards";
import {
  BOT_MESSAGES,
  getBusinessLabel,
  getStepPrompt,
} from "@/bot/messages";
import type { BotFeature } from "@/bot/features/types";
import type { BotContext, BotHandlerResult, BotSessionSnapshot } from "@/bot/types";
import { clearBotSession, saveBotSession } from "@/lib/crm/bot-sessions";
import { createCrmLead } from "@/lib/crm/leads";
import type { LeadAnswers } from "@/lib/crm/types";
import { notifyOwnerAboutLead } from "@/lib/crm/notifications";

async function sendStep(
  ctx: BotContext,
  state: BotSessionSnapshot["state"],
  text?: string
) {
  const prompt = text ?? getStepPrompt(state);
  const keyboard = getKeyboardForState(state, ctx.session.answers.business);

  await ctx.bot.sendMessage(ctx.chatId, prompt, keyboard);
}

function buildSession(
  ctx: BotContext,
  patch: Partial<BotSessionSnapshot>
): BotSessionSnapshot {
  return {
    ...ctx.session,
    ...patch,
    telegramId: ctx.telegramId,
    username: ctx.user.username ?? ctx.session.username,
    firstName: ctx.user.first_name ?? ctx.session.firstName,
  };
}

async function persistSession(session: BotSessionSnapshot) {
  await saveBotSession({
    telegramId: session.telegramId,
    username: session.username,
    firstName: session.firstName,
    state: session.state,
    answers: session.answers,
  });
}

function isLeadAnswersComplete(
  answers: Partial<LeadAnswers>
): answers is LeadAnswers {
  return Boolean(
    answers.business &&
      answers.businessLabel &&
      answers.concern &&
      answers.hasWebsite &&
      answers.hasTelegram &&
      answers.contactTelegram
  );
}

async function completeQuiz(ctx: BotContext): Promise<BotHandlerResult> {
  if (!isLeadAnswersComplete(ctx.session.answers)) {
    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_BUSINESS,
      answers: {},
    });
    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state, BOT_MESSAGES.welcome);
    return { session, handled: true };
  }

  try {
    const lead = await createCrmLead({
      source: "telegram",
      telegramId: ctx.telegramId,
      username: ctx.session.username,
      firstName: ctx.session.firstName,
      answers: ctx.session.answers,
    });

    await notifyOwnerAboutLead(lead);

    const session = buildSession(ctx, {
      state: BOT_STATES.COMPLETED,
      answers: {},
    });

    await persistSession(session);
    await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.thankYou);
    await clearBotSession(ctx.telegramId);

    return { session, handled: true };
  } catch {
    await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.submitError);
    return { session: ctx.session, handled: true };
  }
}

async function handleQuizState(ctx: BotContext): Promise<BotHandlerResult> {
  const { state } = ctx.session;

  if (state === BOT_STATES.COMPLETED) {
    await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.thankYou);
    return { session: ctx.session, handled: true };
  }

  if (state === BOT_STATES.IDLE) {
    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_BUSINESS,
      answers: {},
    });
    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state, BOT_MESSAGES.welcome);
    return { session, handled: true };
  }

  if (state === BOT_STATES.QUIZ_BUSINESS) {
    const business = ctx.callbackData
      ? parseBusinessCallback(ctx.callbackData)
      : null;

    if (!business) {
      await sendStep(ctx, state, BOT_MESSAGES.invalidChoice);
      return { session: ctx.session, handled: true };
    }

    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_CONCERN,
      answers: {
        business,
        businessLabel: getBusinessLabel(business),
      },
    });

    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state);
    return { session, handled: true };
  }

  if (state === BOT_STATES.QUIZ_CONCERN) {
    const business = ctx.session.answers.business;

    if (!business) {
      const session = buildSession(ctx, {
        state: BOT_STATES.QUIZ_BUSINESS,
        answers: {},
      });
      await persistSession(session);
      await sendStep({ ...ctx, session }, session.state);
      return { session, handled: true };
    }

    const concern = ctx.callbackData
      ? parseConcernCallback(ctx.callbackData, business)
      : null;

    if (!concern) {
      await sendStep(ctx, state, BOT_MESSAGES.invalidChoice);
      return { session: ctx.session, handled: true };
    }

    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_WEBSITE,
      answers: {
        ...ctx.session.answers,
        concern,
      },
    });

    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state);
    return { session, handled: true };
  }

  if (state === BOT_STATES.QUIZ_WEBSITE) {
    const hasWebsite = ctx.callbackData
      ? parseYesNoCallback(ctx.callbackData)
      : null;

    if (!hasWebsite) {
      await sendStep(ctx, state, BOT_MESSAGES.invalidChoice);
      return { session: ctx.session, handled: true };
    }

    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_HAS_TELEGRAM,
      answers: {
        ...ctx.session.answers,
        hasWebsite,
      },
    });

    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state);
    return { session, handled: true };
  }

  if (state === BOT_STATES.QUIZ_HAS_TELEGRAM) {
    const hasTelegram = ctx.callbackData
      ? parseYesNoCallback(ctx.callbackData)
      : null;

    if (!hasTelegram) {
      await sendStep(ctx, state, BOT_MESSAGES.invalidChoice);
      return { session: ctx.session, handled: true };
    }

    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_CONTACT,
      answers: {
        ...ctx.session.answers,
        hasTelegram,
      },
    });

    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state);
    return { session, handled: true };
  }

  if (state === BOT_STATES.QUIZ_CONTACT) {
    const contactTelegram = ctx.text
      ? normalizeTelegramContact(ctx.text)
      : null;

    if (!contactTelegram) {
      await ctx.bot.sendMessage(ctx.chatId, BOT_MESSAGES.invalidContact);
      await sendStep(ctx, state);
      return { session: ctx.session, handled: true };
    }

    const session = buildSession(ctx, {
      state: BOT_STATES.QUIZ_CONTACT,
      answers: {
        ...ctx.session.answers,
        contactTelegram,
      },
    });

    return completeQuiz({ ...ctx, session });
  }

  const nextState = getNextQuizState(state);

  if (nextState) {
    const session = buildSession(ctx, { state: nextState });
    await persistSession(session);
    await sendStep({ ...ctx, session }, session.state);
    return { session, handled: true };
  }

  await sendStep(ctx, state, BOT_MESSAGES.invalidChoice);
  return { session: ctx.session, handled: true };
}

async function startQuiz(ctx: BotContext): Promise<BotHandlerResult> {
  const resumed = QUIZ_FLOW.includes(ctx.session.state);
  const session = buildSession(ctx, {
    state: resumed ? ctx.session.state : BOT_STATES.QUIZ_BUSINESS,
    answers: resumed ? ctx.session.answers : {},
  });

  await persistSession(session);
  await sendStep(
    { ...ctx, session },
    session.state,
    resumed ? BOT_MESSAGES.resume : BOT_MESSAGES.welcome
  );

  return { session, handled: true };
}

export const quizFeature: BotFeature = {
  name: "quiz",
  commands: ["/start", "/quiz"],
  states: [...QUIZ_FLOW, BOT_STATES.IDLE, BOT_STATES.COMPLETED],
  handleCommand: async (ctx) => startQuiz(ctx),
  handleState: async (ctx) => handleQuizState(ctx),
};
