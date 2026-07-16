import type { BotFeature } from "@/bot/features/types";

export const leadStatusFeature: BotFeature = {
  name: "lead-status",
  commands: ["/status"],
};

export const consultationFeature: BotFeature = {
  name: "consultation",
  commands: ["/consultation"],
};

export const leadAuditFeature: BotFeature = {
  name: "lead-audit",
  commands: ["/audit"],
};

export const broadcastFeature: BotFeature = {
  name: "broadcast",
  commands: ["/broadcast"],
};

export const crmNotificationsFeature: BotFeature = {
  name: "crm-notifications",
};
