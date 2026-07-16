import type { BotFeature } from "@/bot/features/types";
import { consultationFeature } from "@/bot/features/consultation";
import { crmNotificationsFeature } from "@/bot/features/crm-notifications";
import { leadAuditFeature } from "@/bot/features/lead-audit";
import { leadStatusFeature } from "@/bot/features/lead-status";
import { broadcastFeature } from "@/bot/features/broadcast";
import { quizFeature } from "@/bot/features/quiz";

export const botFeatures: BotFeature[] = [
  quizFeature,
  leadStatusFeature,
  consultationFeature,
  leadAuditFeature,
  broadcastFeature,
  crmNotificationsFeature,
];

export function getFeatureByCommand(command: string): BotFeature | undefined {
  return botFeatures.find((feature) => feature.commands?.includes(command));
}

export function getFeatureByState(state: string): BotFeature | undefined {
  return botFeatures.find((feature) => feature.states?.includes(state));
}
