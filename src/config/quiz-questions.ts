import type { BusinessType } from "@/lib/crm/types";

export const QUIZ_SECTION_ID = "quiz";
export const QUIZ_HREF = "/#quiz";
export const QUIZ_TOTAL_STEPS = 5;

export const QUIZ_BUSINESS_OPTIONS: {
  id: BusinessType;
  label: string;
}[] = [
  { id: "marketplace", label: "Продавец на маркетплейсе" },
  { id: "online", label: "Онлайн-бизнес" },
  { id: "offline", label: "Оффлайн-бизнес" },
];

export const QUIZ_CONCERNS_BY_BUSINESS: Record<BusinessType, string[]> = {
  marketplace: [
    "Нет продаж",
    "Мало заказов",
    "Низкая конверсия",
    "Не понимаю что делать дальше",
  ],
  online: [
    "Мало заявок",
    "Нет системы",
    "Нет Telegram",
    "Хочу внедрить AI",
  ],
  offline: [
    "Мало клиентов",
    "Плохие отзывы",
    "Нет сайта",
    "Нет Telegram",
  ],
};

export const QUIZ_YES_NO_LABELS = {
  yes: "Да",
  no: "Нет",
} as const;
