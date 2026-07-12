export type Locale = "ru" | "zh";

export type CaseBadgeKey =
  | "redesign"
  | "newLaunch"
  | "ctrGrowth"
  | "wildberries"
  | "ozon";

export type CaseCategoryKey =
  | "beauty"
  | "home"
  | "kitchen"
  | "storage"
  | "care";

export interface CaseItemCopy {
  title: string;
  fixes: string[];
  benefits: string[];
}

export interface ApproachCaseCopy {
  title: string;
  imageAlt: string;
  steps: { label: string; text: string }[];
}

export interface BeforeAfterCaseCopy {
  title: string;
  category: string;
  negatives: string[];
  positives: string[];
}

export interface ReviewCopy {
  text: string;
  author: string;
  projectType: string;
}

export interface PricingPlanCopy {
  name: string;
  price: string;
  description: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  header: {
    cases: string;
    approach: string;
    pricing: string;
    reviews: string;
    clientPackage: string;
    telegram: string;
    cta: string;
    switchToZh: string;
    switchToRu: string;
  };
  footer: {
    telegram: string;
    wechat: string;
    email: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    casesCta: string;
    testCta: string;
    sliderHint: string;
  };
  beforeAfter: {
    title: string;
    subtitle: string;
    before: string;
    after: string;
    changed: string;
    beforeAlt: (title: string) => string;
    afterAlt: (title: string) => string;
    cases: Record<string, BeforeAfterCaseCopy>;
  };
  whyOld: {
    title: string;
    typical: string;
    after: string;
    typicalAlt: string;
    afterAlt: string;
    negatives: string[];
    positives: string[];
  };
  redesignApproach: {
    title: string;
    subtitle: string;
    caseLabel: (n: string) => string;
    closing: string;
    stepLabels: {
      task: string;
      insight: string;
      solution: string;
      result: string;
    };
    cases: Record<string, ApproachCaseCopy>;
  };
  cases: {
    title: string;
    subtitle: string;
    filterAll: string;
    categories: Record<CaseCategoryKey, string>;
    badges: Record<CaseBadgeKey, string>;
    slidesCount: (n: number) => string;
    slidesLabel: string;
    fixesLabel: string;
    benefitsLabel: string;
    slideAlt: (title: string, n: number) => string;
    items: Record<string, CaseItemCopy>;
  };
  approach: {
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    note: string;
    plans: PricingPlanCopy[];
  };
  reviews: {
    title: string;
    subtitle: string;
    rating: string;
    ratingLabel: string;
    starsAria: string;
    items: ReviewCopy[];
  };
  about: {
    title: string;
    photoAlt: string;
    paragraphs: string[];
    highlights: string[];
  };
  cta: {
    title: string;
    subtitle: string;
    telegram: string;
    wechat: string;
    email: string;
    note: string;
    copyWechat: string;
    copiedWechat: string;
  };
  clientPackage: {
    title: string;
    subtitle: string;
    sections: Record<
      "welcome-book" | "public-offer" | "pricing",
      {
        emoji: string;
        title: string;
        description: string;
        pageAlt: (page: number) => string;
      }
    >;
  };
}
