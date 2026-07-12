"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="relative bg-cream py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading title={t.pricing.title} subtitle={t.pricing.subtitle} />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {t.pricing.plans.map((plan, index) => (
            <FadeIn key={plan.name} delay={index * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[20px] border bg-white p-6 transition-all duration-300 hover:shadow-card-hover md:p-7",
                  index === 1
                    ? "border-accent/50 shadow-lime"
                    : "border-accent/15 hover:border-accent/30"
                )}
              >
                {index === 1 && (
                  <span className="mb-3 w-fit rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">
                    Хит
                  </span>
                )}
                <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">
                  {plan.name}
                </h3>
                <p className="mt-4 text-2xl font-semibold tracking-tight text-accent md:text-[1.65rem]">
                  {plan.price}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/50">
                  {plan.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.35}>
          <p className="mx-auto mt-10 max-w-xl text-center text-sm leading-relaxed text-ink/40">
            {t.pricing.note}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
