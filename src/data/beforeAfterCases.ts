export interface BeforeAfterImage {
  src: string;
  width: number;
  height: number;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  before: BeforeAfterImage;
  after: BeforeAfterImage;
  negatives: string[];
  positives: string[];
}

export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: "peeler",
    title: "Овощечистка",
    category: "HOME",
    before: { src: "/cases/peeler/before.webp", width: 1679, height: 734 },
    after: { src: "/cases/peeler/after.png", width: 1086, height: 1448 },
    negatives: [
      "Непрофессиональная подача",
      "Польза теряется среди элементов",
      "Снижает ценность товара",
    ],
    positives: [
      "Чёткое позиционирование",
      "Акцент на главном преимуществе",
      "Современный кухонный визуал",
    ],
  },
  {
    id: "cream",
    title: "Крем от прыщей",
    category: "BEAUTY",
    before: { src: "/cases/cream/before.png", width: 1410, height: 1115 },
    after: { src: "/cases/cream/after.png", width: 1086, height: 1448 },
    negatives: [
      "Отталкивающие визуальные элементы",
      "Перегруженная композиция",
      "Не вызывает доверия к продукту",
    ],
    positives: [
      "Чистый косметический визуал",
      "Акцент на результате",
      "Визуал уровня аптечного бренда",
    ],
  },
  {
    id: "nightlight",
    title: "Зеркальный ночник",
    category: "HOME",
    before: { src: "/cases/nightlight/before.webp", width: 1692, height: 730 },
    after: { src: "/cases/nightlight/after.png", width: 1024, height: 1536 },
    negatives: [
      "Нет эмоциональной подачи",
      "Не раскрыт эффект товара",
      "Слабый первый экран",
    ],
    positives: [
      "Эмоциональный wow-эффект",
      "Показан эффект бесконечности",
      "Сильная первая карточка",
    ],
  },
];
