"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const structure = ["Главная", "Услуги", "Кейсы, если нужны", "Варианты размещения / тарифы, если нужны", "О компании", "Контакты"];

export function LandingService() {
  return (
    <section id={PUBLIC_SECTIONS.landing} className="v2-section-py scroll-mt-20 bg-surface-light md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><div className="grid gap-10 rounded-[24px] bg-white p-7 shadow-card md:p-10 lg:grid-cols-[1.05fr_.95fr] lg:p-12"><div><p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">Дополнительная услуга</p><h2 className="mt-5 text-3xl font-medium tracking-tight text-text-primary md:text-5xl">Если бизнесу нужен собственный сайт</h2><p className="mt-6 max-w-xl leading-relaxed text-text-muted">Карты и каналы можно дополнить компактным лендингом с услугами, ценами, вариантами размещения, кейсами и контактами.</p><p className="mt-8 text-3xl font-medium text-text-primary">от 14 990 ₽</p><p className="mt-3 text-sm text-text-subtle">5–14 дней · до 5 раундов правок · размещение на технической ссылке Vercel</p><Button className="mt-8 rounded-[14px]" asChild><a href={`/#${PUBLIC_SECTIONS.concept}`}>Посмотреть пример <ArrowUpRight className="h-4 w-4" /></a></Button></div><div className="rounded-[20px] bg-[#111] p-7 md:p-8"><p className="text-sm font-semibold text-white">Базовая структура</p><ul className="mt-6 space-y-4">{structure.map((item) => <li key={item} className="flex gap-3 text-sm text-[#c8c8c8]"><Check className="h-4 w-4 text-accent" />{item}</li>)}</ul></div></div></FadeIn>
      </div>
    </section>
  );
}
