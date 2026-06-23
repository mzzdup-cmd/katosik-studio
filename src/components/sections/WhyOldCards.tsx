"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/FadeIn";
import { towelsShowcase } from "@/data/towelsShowcase";
import { useLanguage } from "@/i18n/LanguageProvider";

export function WhyOldCards() {
  const { t } = useLanguage();
  const { before, after } = towelsShowcase;

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <FadeIn>
          <h2 className="text-center text-2xl font-medium tracking-tight text-ink md:text-3xl">
            {t.whyOld.title}
          </h2>
        </FadeIn>

        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 items-start gap-3 md:mt-8 md:gap-4">
          <FadeIn delay={0.1}>
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-ink/35">
                {t.whyOld.typical}
              </p>
              <Image
                src={before.src}
                alt={t.whyOld.typicalAlt}
                width={before.width}
                height={before.height}
                className="block h-auto w-full rounded-2xl"
                sizes="(max-width: 768px) 44vw, 240px"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-ink/35">
                {t.whyOld.after}
              </p>
              <Image
                src={after.src}
                alt={t.whyOld.afterAlt}
                width={after.width}
                height={after.height}
                className="block h-auto w-full rounded-2xl"
                sizes="(max-width: 768px) 44vw, 240px"
              />
            </div>
          </FadeIn>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl gap-6 md:grid-cols-2 md:gap-8">
          <FadeIn delay={0.2}>
            <ul className="space-y-2.5">
              {t.whyOld.negatives.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-ink/50"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-[10px] text-red-400">
                    ✕
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.25}>
            <ul className="space-y-2.5">
              {t.whyOld.positives.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-ink"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-[10px] text-accent">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
