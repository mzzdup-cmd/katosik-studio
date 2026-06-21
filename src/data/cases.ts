export type CaseCategory =
  | "beauty"
  | "home"
  | "kitchen"
  | "storage"
  | "care";

export interface CaseStudy {
  id: string;
  title: string;
  category: CaseCategory;
  slideImages: string[];
  badges: string[];
  accentColor: string;
  fixes: string[];
  benefits: string[];
}

export const categoryLabels: Record<CaseCategory, string> = {
  beauty: "Beauty",
  home: "Home",
  kitchen: "Kitchen",
  storage: "Storage",
  care: "Care",
};

function slides(id: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => {
    return `/cases/${id}/${index + 1}.png`;
  });
}

export const cases: CaseStudy[] = [
  {
    id: "thermo-mug",
    title: "Термокружка",
    category: "kitchen",
    slideImages: slides("thermo-mug", 5),
    badges: ["Редизайн", "Wildberries"],
    accentColor: "#8B9DAF",
    fixes: [
      "Нет акцента на сохранении температуры",
      "Слабая подача материалов и объёма",
      "Товар теряется среди аналогов",
    ],
    benefits: [
      "Долгое сохранение тепла",
      "Герметичная крышка без протечек",
      "Удобство для дороги и офиса",
      "Премиальный спортивный визуал",
    ],
  },
  {
    id: "mirror-nightlight",
    title: "Зеркальный ночник",
    category: "home",
    slideImages: slides("mirror-nightlight", 5),
    badges: ["Новый запуск", "Ozon"],
    accentColor: "#A8B5C4",
    fixes: [
      "Главный эффект скрыт внутри карточки",
      "Нет эмоциональной подачи",
      "Слабый первый экран",
    ],
    benefits: [
      "Эффект бесконечности сразу на первом слайде",
      "Атмосфера уюта",
      "WOW-эффект",
      "Подарочный сценарий использования",
    ],
  },
  {
    id: "acne-cream",
    title: "Крем от прыщей",
    category: "beauty",
    slideImages: slides("acne-cream", 5),
    badges: ["Рост CTR", "Wildberries"],
    accentColor: "#E8B4B8",
    fixes: [
      "Отталкивающие визуальные элементы",
      "Перегруженная композиция",
      "Не вызывает доверия к продукту",
    ],
    benefits: [
      "Чистый косметический визуал",
      "Акцент на результате применения",
      "Визуал уровня аптечного бренда",
      "Понятная структура слайдов",
    ],
  },
  {
    id: "kitchen-towels",
    title: "Полотенца для кухни",
    category: "kitchen",
    slideImages: slides("kitchen-towels", 5),
    badges: ["Редизайн", "Ozon", "Рост CTR"],
    accentColor: "#B8C4B0",
    fixes: [
      "Не видна текстура и плотность ткани",
      "Нет сценария использования на кухне",
      "Скучная подача набора",
    ],
    benefits: [
      "Высокая впитываемость",
      "Плотная мягкая ткань",
      "Набор для ежедневного использования",
      "Аккуратный домашний визуал",
    ],
  },
  {
    id: "storage-cofr",
    title: "Кофр для хранения",
    category: "storage",
    slideImages: slides("storage-cofr", 4),
    badges: ["Новый запуск", "Wildberries"],
    accentColor: "#C4B8A8",
    fixes: [
      "Не показан масштаб в интерьере",
      "Сложно понять вместимость",
      "Дешёвый визуал упаковки",
    ],
    benefits: [
      "Компактное хранение вещей",
      "Плотная ткань и надёжная молния",
      "Подходит для шкафа и полки",
      "Порядок без визуального шума",
    ],
  },
  {
    id: "stretch-cream",
    title: "Крем от растяжек",
    category: "beauty",
    slideImages: slides("stretch-cream", 5),
    badges: ["Редизайн", "Ozon"],
    accentColor: "#D4B8C4",
    fixes: [
      "Слишком медицинская подача без эмоции",
      "Нет фокуса на результате ухода",
      "Слабое позиционирование среди конкурентов",
    ],
    benefits: [
      "Уход за кожей при изменениях фигуры",
      "Мягкая текстура и ежедневное применение",
      "Доверительный beauty-визуал",
      "Понятные этапы использования",
    ],
  },
  {
    id: "peeler",
    title: "Овощечистка",
    category: "kitchen",
    slideImages: slides("peeler", 3),
    badges: ["Рост CTR", "Wildberries", "Редизайн"],
    accentColor: "#C9A96E",
    fixes: [
      "Визуальный шум",
      "Нет акцента на результате использования",
      "Потеря товара среди конкурентов",
    ],
    benefits: [
      "Тонкая шинковка капусты",
      "Два инструмента в одном",
      "Быстрая подготовка ингредиентов",
      "Современный кухонный визуал",
    ],
  },
  {
    id: "kitchen-funnel",
    title: "Кухонная воронка",
    category: "kitchen",
    slideImages: slides("kitchen-funnel", 5),
    badges: ["Новый запуск", "Ozon"],
    accentColor: "#9AABB8",
    fixes: [
      "Товар выглядит как мелкий аксессуар",
      "Не показаны сценарии использования",
      "Нет акцента на удобстве и безопасности",
    ],
    benefits: [
      "Аккуратный налив без проливов",
      "Подходит для банок и бутылок",
      "Компактное хранение на кухне",
      "Чистый функциональный визуал",
    ],
  },
  {
    id: "foot-scraper",
    title: "Скребок для ног",
    category: "care",
    slideImages: slides("foot-scraper", 4),
    badges: ["Редизайн", "Wildberries"],
    accentColor: "#C4A882",
    fixes: [
      "Неприятная визуальная подача",
      "Нет акцента на результате ухода",
      "Слабое доверие к качеству",
    ],
    benefits: [
      "Бережный уход за стопами",
      "Удобная форма для домашнего использования",
      "Акцент на гладкости и комфорте",
      "Спокойный уходовый визуал",
    ],
  },
  {
    id: "storage-container",
    title: "Контейнер для хранения",
    category: "kitchen",
    slideImages: slides("storage-container", 5),
    badges: ["Новый запуск", "Ozon", "Рост CTR"],
    accentColor: "#B0A898",
    fixes: [
      "Не видна герметичность и объём",
      "Нет примеров хранения продуктов",
      "Однотипная подача как у конкурентов",
    ],
    benefits: [
      "Прозрачный корпус — видно содержимое",
      "Плотная крышка без запахов",
      "Удобный размер для холодильника",
      "Аккуратный кухонный стиль",
    ],
  },
];
