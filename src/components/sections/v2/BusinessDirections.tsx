"use client";

import { Building2, Coffee, Hotel, ShoppingBag, Sparkles, Stethoscope } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const audiences = [
  [Hotel, "Гостиницы / турбазы / глэмпинги"],
  [Coffee, "Кафе / рестораны / кофейни"],
  [Sparkles, "Салоны / студии / beauty"],
  [Stethoscope, "Клиники / стоматологии"],
  [ShoppingBag, "Магазины / шоурумы"],
  [Building2, "Другой локальный бизнес"],
] as const;

export function BusinessDirections() {
  return (
    <section id={PUBLIC_SECTIONS.audience} className="v2-section-py scroll-mt-20 bg-surface-light md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><SectionHeading title="Для офлайн-бизнеса, который клиенты ищут в интернете" subtitle="Одна система цифровой упаковки адаптируется к контексту вашего бизнеса — без отдельных шаблонных продуктов под каждую нишу." /></FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map(([Icon, title], index) => (
            <FadeIn key={title} delay={index * .04}>
              <article className="v2-card v2-card-hover flex min-h-44 flex-col justify-between p-7 md:p-8">
                <Icon className="h-6 w-6 text-accent" strokeWidth={1.6} />
                <h3 className="mt-8 text-lg font-medium leading-snug text-text-primary">{title}</h3>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
