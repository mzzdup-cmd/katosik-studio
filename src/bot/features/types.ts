import type { BotContext, BotHandlerResult } from "@/bot/types";

export type BotFeature = {
  name: string;
  commands?: string[];
  states?: string[];
  handleCommand?: (ctx: BotContext) => Promise<BotHandlerResult | void>;
  handleState?: (ctx: BotContext) => Promise<BotHandlerResult | void>;
};

export type FeatureHandler = NonNullable<BotFeature["handleCommand"]>;
