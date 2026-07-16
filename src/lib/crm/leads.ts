import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase-admin";
import type {
  CreateLeadInput,
  CrmLead,
  LeadAnswers,
  LeadStatus,
} from "@/lib/crm/types";

const LEADS_COLLECTION = "leads";

type LeadDocument = {
  createdAt: Timestamp;
  source: CreateLeadInput["source"];
  telegramId: string | null;
  username: string | null;
  firstName: string | null;
  answers: LeadAnswers;
  status: LeadStatus;
  managerId: string | null;
};

function mapLeadDocument(id: string, data: LeadDocument): CrmLead {
  return {
    id,
    createdAt: data.createdAt.toDate(),
    source: data.source,
    telegramId: data.telegramId,
    username: data.username,
    firstName: data.firstName,
    answers: data.answers,
    status: data.status,
    managerId: data.managerId,
  };
}

export async function createCrmLead(input: CreateLeadInput): Promise<CrmLead> {
  const db = getAdminDb();

  const payload: Omit<LeadDocument, "createdAt"> & {
    createdAt: FieldValue;
  } = {
    createdAt: FieldValue.serverTimestamp(),
    source: input.source,
    telegramId: input.telegramId ?? null,
    username: input.username ?? null,
    firstName: input.firstName ?? null,
    answers: input.answers,
    status: "new",
    managerId: null,
  };

  const docRef = await db.collection(LEADS_COLLECTION).add(payload);
  const snapshot = await docRef.get();

  if (!snapshot.exists) {
    throw new Error("Failed to create lead");
  }

  return mapLeadDocument(snapshot.id, snapshot.data() as LeadDocument);
}

export async function getCrmLeadById(leadId: string): Promise<CrmLead | null> {
  const db = getAdminDb();
  const snapshot = await db.collection(LEADS_COLLECTION).doc(leadId).get();

  if (!snapshot.exists) {
    return null;
  }

  return mapLeadDocument(snapshot.id, snapshot.data() as LeadDocument);
}

export async function getLatestCrmLeadByTelegramId(
  telegramId: string
): Promise<CrmLead | null> {
  const db = getAdminDb();
  const snapshot = await db
    .collection(LEADS_COLLECTION)
    .where("telegramId", "==", telegramId)
    .get();

  if (snapshot.empty) {
    return null;
  }

  const leads = snapshot.docs
    .map((doc) => mapLeadDocument(doc.id, doc.data() as LeadDocument))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return leads[0] ?? null;
}

export function isCrmLeadsAvailable(): boolean {
  return isFirebaseAdminConfigured();
}
