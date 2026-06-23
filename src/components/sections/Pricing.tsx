"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading title={t.pricing.title} subtitle={t.pricing.subtitle} />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {t.pricing.plans.map((plan, index) => (
            <FadeIn key={plan.name} delay={index * 0.08}>
              <div className="flex h-full flex-col rounded-[24px] border border-ink/[0.06] bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover md:p-7">
                <h3 className="text-base font-medium text-ink">{plan.name}</h3>
                <p className="mt-4 text-2xl font-medium tracking-tight text-ink md:text-[1.65rem]">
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
