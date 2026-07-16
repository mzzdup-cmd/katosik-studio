"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

export function BusinessCases() {
  return (
    <section
      id={PUBLIC_SECTIONS.cases}
      data-header-theme="light"
      className="v2-section-py scroll-mt-20 bg-surface-light md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            title="Кейсы"
            subtitle="Первые проекты уже в работе."
            className="[&_h2]:text-text-primary [&_p]:max-w-2xl [&_p]:text-text-muted"
          />
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="v2-card mx-auto max-w-3xl px-8 py-14 text-center md:px-12 md:py-16">
            <p className="text-xs font-medium uppercase tracking-wider text-accent">
              Первые проекты
            </p>
            <p className="mt-5 text-2xl font-medium tracking-tight text-text-primary md:text-3xl">
              Скоро здесь появятся реальные кейсы
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-muted md:text-base">
              Мы готовим публикацию результатов клиентов с честными данными и
              описанием изменений в бизнесе.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
