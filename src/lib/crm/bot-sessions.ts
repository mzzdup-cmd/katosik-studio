import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import type {
  BotSessionState,
  LeadAnswers,
  TelegramBotSession,
} from "@/lib/crm/types";

const SESSIONS_COLLECTION = "telegram_sessions";

type SessionDocument = {
  telegramId: string;
  username: string | null;
  firstName: string | null;
  state: BotSessionState;
  answers: Partial<LeadAnswers>;
  updatedAt: Timestamp | FieldValue;
};

function mapSessionDocument(data: SessionDocument): TelegramBotSession {
  return {
    telegramId: data.telegramId,
    username: data.username,
    firstName: data.firstName,
    state: data.state,
    answers: data.answers,
    updatedAt:
      data.updatedAt instanceof Timestamp
        ? data.updatedAt.toDate()
        : new Date(),
  };
}

function getSessionRef(telegramId: string) {
  return getAdminDb().collection(SESSIONS_COLLECTION).doc(telegramId);
}

export async function getBotSession(
  telegramId: string
): Promise<TelegramBotSession | null> {
  const snapshot = await getSessionRef(telegramId).get();

  if (!snapshot.exists) {
    return null;
  }

  return mapSessionDocument(snapshot.data() as SessionDocument);
}

export async function saveBotSession(session: {
  telegramId: string;
  username?: string | null;
  firstName?: string | null;
  state: BotSessionState;
  answers: Partial<LeadAnswers>;
}): Promise<TelegramBotSession> {
  const payload: SessionDocument = {
    telegramId: session.telegramId,
    username: session.username ?? null,
    firstName: session.firstName ?? null,
    state: session.state,
    answers: session.answers,
    updatedAt: FieldValue.serverTimestamp(),
  };

  const ref = getSessionRef(session.telegramId);
  await ref.set(payload, { merge: true });
  const snapshot = await ref.get();

  return mapSessionDocument(snapshot.data() as SessionDocument);
}

export async function clearBotSession(telegramId: string): Promise<void> {
  await getSessionRef(telegramId).delete();
}
