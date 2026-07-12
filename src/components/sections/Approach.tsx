"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Approach() {
  const { t } = useLanguage();
  const steps = t.approach.steps.map((step, index) => ({
    ...step,
    number: String(index + 1).padStart(2, "0"),
  }));

  return (
    <section id="approach" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            title={t.approach.title}
            subtitle={t.approach.subtitle}
          />
        </FadeIn>

        <div className="hidden md:block">
          <FadeIn delay={0.1}>
            <div className="relative">
              <div className="absolute left-0 right-0 top-[2.75rem] h-px bg-accent/15" />

              <div className="grid grid-cols-5 gap-6">
                {steps.map((step, index) => (
                  <div key={step.number} className="relative text-center">
                    <div className="relative z-10 mx-auto flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full border border-accent/20 bg-white">
                      <span className="text-2xl font-medium tracking-tight text-accent">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-6 text-base font-medium text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/45">
                      {step.description}
                    </p>
                    {index < steps.length - 1 && (
                      <div className="absolute -right-3 top-[2.5rem] z-20 text-ink/15">
                        →
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="md:hidden">
          <div className="space-y-0">
            {steps.map((step, index) => (
              <FadeIn key={step.number} delay={index * 0.08}>
                <div className="relative flex gap-6 pb-10">
                  {index < steps.length - 1 && (
                    <div className="absolute left-[1.35rem] top-12 bottom-0 w-px bg-accent/15" />
                  )}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-white">
                    <span className="text-sm font-medium text-accent">
                      {step.number}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="text-base font-medium text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/45">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
