export const PUBLIC_SECTIONS = {
  audience: "audience",
  audit: "audit",
  problems: "problems",
  education: "education",
  turnkey: "turnkey",
  landing: "landing",
  concept: "concept",
  about: "about",
  faq: "faq",
  contacts: "contacts",
} as const;

export const PUBLIC_NAV = [
  { label: "Главная", href: "/" },
  { label: "Аудит", href: `/#${PUBLIC_SECTIONS.audit}` },
  { label: "Обучение", href: `/#${PUBLIC_SECTIONS.education}` },
  { label: "Под ключ", href: `/#${PUBLIC_SECTIONS.turnkey}` },
  { label: "Лендинг", href: `/#${PUBLIC_SECTIONS.landing}` },
  { label: "О студии", href: `/#${PUBLIC_SECTIONS.about}` },
] as const;

export const AUDIT_CTA_HREF = `/#${PUBLIC_SECTIONS.audit}`;
