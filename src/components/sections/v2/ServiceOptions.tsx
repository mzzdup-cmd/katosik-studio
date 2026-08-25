"use client";

import { Check } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { PUBLIC_SECTIONS } from "@/config/public-nav";
import { TELEGRAM_URL } from "@/lib/site";

export function ServiceOptions() {
  return (
    <section className="v2-section-py bg-surface-light">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><SectionHeading title="Выберите, как удобнее внедрить систему" /></FadeIn>
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn><article className="v2-card h-full p-8 md:p-10"><p className="text-xs font-semibold tracking-wider text-text-subtle">ВАРИАНТ 1</p><h3 className="mt-5 text-3xl font-medium tracking-tight text-text-primary">Внедрить внутри бизнеса</h3><p className="mt-6 text-xl font-medium text-text-primary">KATOSIK AI <span className="text-accent">9 990 ₽</span></p><p className="mt-5 max-w-xl leading-relaxed text-text-muted">Вы или сотрудник проходите систему и самостоятельно приводите площадки в порядок.</p><Button className="mt-9 rounded-[14px]" asChild><a href={`/#${PUBLIC_SECTIONS.education}`}>Подробнее об обучении</a></Button></article></FadeIn>
          <FadeIn delay={.06}><article className="relative h-full overflow-hidden rounded-[24px] bg-[#111] p-8 text-white md:p-10"><div className="absolute right-0 top-0 rounded-bl-2xl bg-accent px-4 py-2 text-xs font-semibold text-black">KATOSIK AI В ПОДАРОК</div><p className="text-xs font-semibold tracking-wider text-[#888]">ВАРИАНТ 2</p><h3 className="mt-5 max-w-xl text-3xl font-medium tracking-tight">Передать первоначальное оформление мне</h3><p className="mt-6 text-2xl font-medium text-accent">от 25 990 ₽</p><ul className="mt-6 space-y-3">{["Яндекс Карты", "2ГИС", "Telegram", "Связанные элементы цифровой упаковки"].map((item) => <li key={item} className="flex gap-3 text-sm text-[#c8c8c8]"><Check className="h-4 w-4 text-accent" />{item}</li>)}</ul><p className="mt-6 text-sm text-[#999]">Срок 5–14 дней · до 3 раундов правок</p><Button className="mt-9 rounded-[14px]" asChild><a href={TELEGRAM_URL} target="_blank" rel="noreferrer">Обсудить оформление</a></Button></article></FadeIn>
        </div>
      </div>
    </section>
  );
}
