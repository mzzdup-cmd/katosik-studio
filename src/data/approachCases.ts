export interface ApproachCaseStep {
  label: string;
  text: string;
}

export interface ApproachCase {
  id: string;
  number: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: "left" | "right";
  steps: ApproachCaseStep[];
}

export const approachCases: ApproachCase[] = [
  {
    id: "peeler",
    number: "01",
    title: "Овощечистка",
    imageSrc: "/cases/peeler/after.png",
    imageAlt: "Овощечистка — главный слайд редизайна",
    imageWidth: 1086,
    imageHeight: 1448,
    imagePosition: "left",
    steps: [
      {
        label: "Задача",
        text: "Товар выглядел как дешёвый кухонный аксессуар среди сотен аналогов.",
      },
      {
        label: "Что обнаружила",
        text: "Покупатель покупает не овощечистку. Покупатель покупает быстрый способ приготовить салат, гарнир или ужин.",
      },
      {
        label: "Решение",
        text: "Главным смыслом первого слайда сделала тонкую шинковку капусты. Убрала лишнюю информацию и показала результат использования.",
      },
      {
        label: "Результат",
        text: "Карточка стала выглядеть как отдельный кухонный бренд, а не как типичный товар с маркетплейса.",
      },
    ],
  },
  {
    id: "cream",
    number: "02",
    title: "Крем от прыщей",
    imageSrc: "/cases/cream/after.png",
    imageAlt: "Крем от прыщей — главный слайд редизайна",
    imageWidth: 1086,
    imageHeight: 1448,
    imagePosition: "right",
    steps: [
      {
        label: "Задача",
        text: "Карточка выглядела перегруженной и вызывала недоверие.",
      },
      {
        label: "Что обнаружила",
        text: "Покупатель хочет видеть не проблему кожи, а результат применения продукта.",
      },
      {
        label: "Решение",
        text: "Построила визуал вокруг ощущения чистоты, ухода и аптечной косметики.",
      },
      {
        label: "Результат",
        text: "Карточка стала восприниматься как брендовый уходовый продукт.",
      },
    ],
  },
  {
    id: "nightlight",
    number: "03",
    title: "Зеркальный ночник",
    imageSrc: "/cases/nightlight/after.png",
    imageAlt: "Зеркальный ночник — главный слайд редизайна",
    imageWidth: 1024,
    imageHeight: 1536,
    imagePosition: "left",
    steps: [
      {
        label: "Задача",
        text: "Главный эффект товара был скрыт внутри карточки.",
      },
      {
        label: "Что обнаружила",
        text: "Покупают не ночник. Покупают атмосферу и эмоцию.",
      },
      {
        label: "Решение",
        text: "Показала эффект бесконечности сразу на первом экране.",
      },
      {
        label: "Результат",
        text: "Появился эмоциональный wow-эффект и сильная причина открыть карточку.",
      },
    ],
  },
];

export const approachClosing =
  "Именно поэтому я не начинаю работу с дизайна. Сначала ищу причину покупки, а затем превращаю её в визуал.";
