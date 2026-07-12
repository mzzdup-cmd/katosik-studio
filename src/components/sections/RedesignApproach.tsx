"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/shared/FadeIn";
import { approachCases, type ApproachCase } from "@/data/approachCases";
import { useLanguage } from "@/i18n/LanguageProvider";

function ApproachCaseBlock({
  caseItem,
  index,
}: {
  caseItem: ApproachCase;
  index: number;
}) {
  const { t } = useLanguage();
  const copy = t.redesignApproach.cases[caseItem.id];
  if (!copy) return null;

  const imageLeft = caseItem.imagePosition === "left";

  return (
    <FadeIn delay={index * 0.08}>
      <article className="relative pt-6 md:pt-8">
        <div
          className={cn(
            "grid items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-20",
            !imageLeft && "lg:[&>*:first-child]:order-2"
          )}
        >
          <div
            className={cn(
              "flex items-start gap-3 md:gap-5 lg:gap-6",
              !imageLeft && "flex-row-reverse"
            )}
          >
            <span className="shrink-0 select-none pt-1 text-[3rem] font-medium leading-none tracking-tighter text-ink/[0.14] md:pt-2 md:text-[5rem] lg:text-[6.5rem]">
              {caseItem.number}
            </span>
            <div className="min-w-0 flex-1 overflow-hidden rounded-[28px] border border-accent/10 shadow-soft md:rounded-[32px]">
              <Image
                src={caseItem.imageSrc}
                alt={copy.imageAlt}
                width={caseItem.imageWidth}
                height={caseItem.imageHeight}
                className="block h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>
          </div>

          <div className="lg:py-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {t.redesignApproach.caseLabel(caseItem.number)}
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-ink md:text-3xl">
              {copy.title}
            </h3>

            <div className="mt-8 space-y-7 md:mt-10 md:space-y-8">
              {copy.steps.map((step) => (
                <div key={step.label}>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/35">
                    {step.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65 md:text-base md:leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

export function RedesignApproach() {
  const { t } = useLanguage();

  return (
    <section id="redesign-approach" className="bg-white py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
              {t.redesignApproach.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/50 md:mt-6 md:text-lg">
              {t.redesignApproach.subtitle}
            </p>
          </div>
        </FadeIn>

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-32 lg:space-y-40">
          {approachCases.map((caseItem, index) => (
            <ApproachCaseBlock
              key={caseItem.id}
              caseItem={caseItem}
              index={index}
            />
          ))}
        </div>

        <FadeIn delay={0.2}>
          <blockquote className="mx-auto mt-24 max-w-3xl border-t border-accent/15 pt-12 text-center md:mt-32 md:pt-16">
            <p className="text-lg font-medium leading-relaxed tracking-tight text-ink md:text-xl md:leading-relaxed">
              {t.redesignApproach.closing}
            </p>
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
