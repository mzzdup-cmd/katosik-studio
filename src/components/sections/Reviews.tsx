"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { useLanguage } from "@/i18n/LanguageProvider";

function Stars({ label }: { label: string }) {
  return (
    <span className="text-sm tracking-wider text-accent" aria-label={label}>
      ★★★★★
    </span>
  );
}

export function Reviews() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="bg-cream py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">
              {t.reviews.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/45 md:text-base">
              {t.reviews.subtitle}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-ink/[0.06] bg-white px-5 py-2.5 shadow-soft md:mt-10">
            <span className="text-sm tracking-wider text-accent">★★★★★</span>
            <span className="text-sm font-medium text-ink">{t.reviews.rating}</span>
            <span className="text-sm text-ink/35">{t.reviews.ratingLabel}</span>
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.reviews.items.map((review, index) => (
            <FadeIn key={`${review.author}-${index}`} delay={0.12 + index * 0.06}>
              <article className="flex h-full flex-col rounded-[24px] border border-ink/[0.06] bg-white p-6 md:p-7">
                <Stars label={t.reviews.starsAria} />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink/65 md:text-[15px] md:leading-relaxed">
                  {review.text}
                </blockquote>
                <div className="mt-6">
                  <p className="text-sm font-medium text-ink">
                    — {review.author}
                  </p>
                  <p className="mt-1 text-xs text-ink/40">{review.projectType}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
