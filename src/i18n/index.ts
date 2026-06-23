import type { Dictionary, Locale } from "./types";
import { ru } from "./ru";
import { zh } from "./zh";

const dictionaries: Record<Locale, Dictionary> = { ru, zh };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale };
