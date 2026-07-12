"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cases, type CaseCategory, type CaseStudy } from "@/data/cases";
import type { CaseCategoryKey } from "@/i18n/types";
import { useLanguage } from "@/i18n/LanguageProvider";

const categories: (CaseCategory | "all")[] = [
  "all",
  "beauty",
  "kitchen",
  "storage",
  "home",
  "care",
];

export function Cases() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CaseCategory | "all">(
    "all"
  );
  const [expandedCase, setExpandedCase] = useState<string | null>(null);

  const filtered =
    activeCategory === "all"
      ? cases
      : cases.filter((c) => c.category === activeCategory);

  return (
    <section id="cases" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading title={t.cases.title} subtitle={t.cases.subtitle} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mb-12 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm transition-all duration-300",
                  activeCategory === cat
                    ? "bg-accent text-black"
                    : "border border-accent/15 bg-white text-ink/50 hover:border-accent/30 hover:text-ink"
                )}
              >
                {cat === "all"
                  ? t.cases.filterAll
                  : t.cases.categories[cat as CaseCategoryKey]}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((caseItem, index) => (
            <FadeIn key={caseItem.id} delay={index * 0.05}>
              <CaseCard
                caseItem={caseItem}
                isExpanded={expandedCase === caseItem.id}
                onToggle={() =>
                  setExpandedCase(
                    expandedCase === caseItem.id ? null : caseItem.id
                  )
                }
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseSlideThumbnails({
  caseItem,
  title,
}: {
  caseItem: CaseStudy;
  title: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
      {caseItem.slideImages.map((src, index) => (
        <div
          key={src}
          className="relative w-16 shrink-0 overflow-hidden rounded-xl lg:w-full"
        >
          <Image
            src={src}
            alt={t.cases.slideAlt(title, index + 1)}
            width={1086}
            height={1448}
            className="block h-auto w-full rounded-xl"
            sizes="80px"
          />
        </div>
      ))}
    </div>
  );
}

function CaseCard({
  caseItem,
  isExpanded,
  onToggle,
}: {
  caseItem: CaseStudy;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const { t } = useLanguage();
  const copy = t.cases.items[caseItem.id];
  if (!copy) return null;

  return (
    <motion.div
      layout
      className="overflow-hidden rounded-[24px] border border-accent/10 bg-white shadow-card transition-all duration-300 hover:border-accent/25 hover:shadow-card-hover"
    >
      <button
        onClick={onToggle}
        className="flex w-full items-start justify-between p-6 text-left md:p-8"
      >
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-ink/35">
              {t.cases.categories[caseItem.category]}
            </span>
            <span className="text-xs text-ink/25">·</span>
            <span className="text-xs text-ink/35">
              {t.cases.slidesCount(caseItem.slideImages.length)}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-medium tracking-tight text-ink md:text-2xl">
              {copy.title}
            </h3>
            {caseItem.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-accent/15 bg-white px-2 py-0.5 text-[10px] font-medium text-ink/45"
              >
                {t.cases.badges[badge]}
              </span>
            ))}
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-ink/30" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="border-t border-accent/10 px-6 pb-8 pt-6 md:px-8">
              <div className="grid gap-8 lg:grid-cols-[120px_1fr] lg:gap-10">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-ink/35">
                    {t.cases.slidesLabel}
                  </p>
                  <CaseSlideThumbnails
                    caseItem={caseItem}
                    title={copy.title}
                  />
                </div>

                <div className="space-y-8">
                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-ink/35">
                      {t.cases.fixesLabel}
                    </p>
                    <ul className="space-y-2">
                      {copy.fixes.map((fix) => (
                        <li
                          key={fix}
                          className="flex items-start gap-2 text-sm text-ink/60"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink/20" />
                          {fix}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-ink/35">
                      {t.cases.benefitsLabel}
                    </p>
                    <ul className="space-y-2">
                      {copy.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-sm text-ink"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                            style={{ backgroundColor: caseItem.accentColor }}
                          />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
