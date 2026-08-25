"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { PUBLIC_SECTIONS } from "@/config/public-nav";
import { TELEGRAM_URL } from "@/lib/site";

const steps = ["Анализ текущих площадок", "Сбор материалов", "Оформление", "Согласование", "Передача системы и KATOSIK AI"];

export function BusinessProcess() {
  return (
    <section id={PUBLIC_SECTIONS.turnkey} className="v2-section-py scroll-mt-20 bg-white md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><SectionHeading title="Оформление под ключ" subtitle="Если нет времени или желания заниматься первоначальной настройкой, я могу выполнить её за вас." /></FadeIn>
        <div className="grid gap-4 md:grid-cols-5">{steps.map((step, index) => <FadeIn key={step} delay={index * .05}><article className="v2-card h-full p-6"><span className="text-xs font-semibold text-accent">0{index + 1}</span><h3 className="mt-8 text-lg font-medium leading-snug text-text-primary">{step}</h3></article></FadeIn>)}</div>
        <FadeIn><div className="mt-10 flex flex-col gap-8 rounded-[22px] bg-[#111] p-7 text-white md:flex-row md:items-center md:justify-between md:p-9"><div><p className="text-3xl font-medium text-accent">от 25 990 ₽</p><p className="mt-3 text-sm text-[#aaa]">5–14 дней · до 3 раундов правок · цена зависит от объёма работ</p></div><Button size="lg" className="rounded-[14px]" asChild><a href={TELEGRAM_URL} target="_blank" rel="noreferrer">Обсудить оформление</a></Button></div></FadeIn>
      </div>
    </section>
  );
}
