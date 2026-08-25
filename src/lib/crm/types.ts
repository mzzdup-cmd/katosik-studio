export type BusinessType = "marketplace" | "online" | "offline";
export type YesNo = "yes" | "no";
export type LeadSource = "landing" | "telegram";
export type LeadStatus = "new" | "in_progress" | "done" | "archived";

export type LeadAnswers = {
  business: BusinessType;
  businessLabel: string;
  concern: string;
  hasWebsite: YesNo;
  hasTelegram: YesNo;
  contactTelegram: string;
  requestType?: "audit";
  companyName?: string;
  yandexMapsUrl?: string;
  contact?: string;
};

export type CrmLead = {
  id: string;
  createdAt: Date;
  source: LeadSource;
  telegramId: string | null;
  username: string | null;
  firstName: string | null;
  answers: LeadAnswers;
  status: LeadStatus;
  managerId: string | null;
};

export type CreateLeadInput = {
  source: LeadSource;
  telegramId?: string | null;
  username?: string | null;
  firstName?: string | null;
  answers: LeadAnswers;
};

export type BotSessionState =
  | "idle"
  | "quiz_business"
  | "quiz_concern"
  | "quiz_website"
  | "quiz_has_telegram"
  | "quiz_contact"
  | "completed";

export type TelegramBotSession = {
  telegramId: string;
  username: string | null;
  firstName: string | null;
  state: BotSessionState;
  answers: Partial<LeadAnswers>;
  updatedAt: Date;
};
