export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    name: "Базовый",
    price: "от 990 ₽",
    description: "Редизайн карточки товара с проработкой структуры и визуала.",
  },
  {
    id: "standard",
    name: "Стандарт",
    price: "от 2 990 ₽",
    description:
      "Полноценный проект с анализом конкурентов и несколькими концепциями.",
  },
  {
    id: "express",
    name: "Экспресс",
    price: "от 3 990 ₽",
    description:
      "Быстрое создание карточки товара с проработкой структуры и визуала в течение 12 часов или быстрее.",
  },
  {
    id: "individual",
    name: "Индивидуальный",
    price: "Цена обсуждается",
    description:
      "Для большого количества товаров, брендов и больших проектов.",
  },
];

export const pricingNote =
  "Итоговая стоимость обсуждается индивидуально после знакомства с товаром.";
