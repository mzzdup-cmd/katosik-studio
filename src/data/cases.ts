import type { CaseBadgeKey, CaseCategoryKey } from "@/i18n/types";

export type CaseCategory = CaseCategoryKey;

export interface CaseStudy {
  id: string;
  category: CaseCategory;
  slideImages: string[];
  badges: CaseBadgeKey[];
  accentColor: string;
}

function slides(id: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) => {
    return `/cases/${id}/${index + 1}.png`;
  });
}

export const cases: CaseStudy[] = [
  {
    id: "thermo-mug",
    category: "kitchen",
    slideImages: slides("thermo-mug", 5),
    badges: ["redesign", "wildberries"],
    accentColor: "#8B9DAF",
  },
  {
    id: "mirror-nightlight",
    category: "home",
    slideImages: slides("mirror-nightlight", 5),
    badges: ["newLaunch", "ozon"],
    accentColor: "#A8B5C4",
  },
  {
    id: "acne-cream",
    category: "beauty",
    slideImages: slides("acne-cream", 5),
    badges: ["ctrGrowth", "wildberries"],
    accentColor: "#E8B4B8",
  },
  {
    id: "kitchen-towels",
    category: "kitchen",
    slideImages: slides("kitchen-towels", 5),
    badges: ["redesign", "ozon", "ctrGrowth"],
    accentColor: "#B8C4B0",
  },
  {
    id: "storage-cofr",
    category: "storage",
    slideImages: slides("storage-cofr", 4),
    badges: ["newLaunch", "wildberries"],
    accentColor: "#C4B8A8",
  },
  {
    id: "stretch-cream",
    category: "beauty",
    slideImages: slides("stretch-cream", 5),
    badges: ["redesign", "ozon"],
    accentColor: "#D4B8C4",
  },
  {
    id: "peeler",
    category: "kitchen",
    slideImages: slides("peeler", 3),
    badges: ["ctrGrowth", "wildberries", "redesign"],
    accentColor: "#C9A96E",
  },
  {
    id: "kitchen-funnel",
    category: "kitchen",
    slideImages: slides("kitchen-funnel", 5),
    badges: ["newLaunch", "ozon"],
    accentColor: "#9AABB8",
  },
  {
    id: "foot-scraper",
    category: "care",
    slideImages: slides("foot-scraper", 4),
    badges: ["redesign", "wildberries"],
    accentColor: "#C4A882",
  },
  {
    id: "storage-container",
    category: "kitchen",
    slideImages: slides("storage-container", 5),
    badges: ["newLaunch", "ozon", "ctrGrowth"],
    accentColor: "#B0A898",
  },
];
