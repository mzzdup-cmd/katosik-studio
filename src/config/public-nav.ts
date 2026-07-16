import { QUIZ_HREF } from "@/config/quiz";

export const PUBLIC_SECTIONS = {
  directions: "directions",
  quiz: "quiz",
  problems: "problems",
  process: "process",
  cases: "cases",
  about: "about",
  contacts: "contacts",
} as const;

export const PUBLIC_NAV = [
  { label: "Главная", href: "/" },
  { label: "Возможности", href: `/#${PUBLIC_SECTIONS.directions}` },
  { label: "Кейсы", href: `/#${PUBLIC_SECTIONS.cases}` },
  { label: "О нас", href: `/#${PUBLIC_SECTIONS.about}` },
  { label: "Контакты", href: `/#${PUBLIC_SECTIONS.contacts}` },
] as const;

export const QUIZ_CTA_HREF = QUIZ_HREF;
