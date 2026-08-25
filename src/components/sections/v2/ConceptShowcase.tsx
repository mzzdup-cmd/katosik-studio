"use client";

import { Map, MapPin, MessageCircle, Monitor } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const channels = [[MapPin, "Яндекс Карты", "Полная карточка, услуги и визуальная галерея"], [Map, "2ГИС", "Единые данные и понятная навигация"], [MessageCircle, "Telegram", "Оформленный канал с контентной структурой"], [Monitor, "Лендинг", "Компактная страница с размещением и контактами"]] as const;

export function ConceptShowcase() {
  return (
    <section id={PUBLIC_SECTIONS.concept} className="v2-section-py scroll-mt-20 bg-[#090909] md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><div className="flex flex-wrap items-start justify-between gap-6"><SectionHeading title="Пример цифровой упаковки бизнеса" subtitle="Демонстрационный концепт для турбазы «Лесная точка». Это не реальный клиент и не коммерческий кейс." className="mb-0 [&_h2]:text-white [&_p]:text-[#aaa]" /><span className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-black">КОНЦЕПТ</span></div></FadeIn>
        <div className="mt-14 grid gap-5 md:grid-cols-2">{channels.map(([Icon, title, text], index) => <FadeIn key={title} delay={index * .05}><article className="group rounded-[22px] border border-white/10 bg-[#141414] p-7 md:p-8"><div className="flex items-center justify-between"><Icon className="h-6 w-6 text-accent" /><span className="text-[10px] uppercase tracking-wider text-[#777]">Лесная точка</span></div><h3 className="mt-12 text-2xl font-medium text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[#aaa]">{text}</p><div className="mt-7 h-2 overflow-hidden rounded-full bg-white/5"><div className="h-full bg-accent" style={{ width: `${68 + index * 8}%` }} /></div></article></FadeIn>)}</div>
      </div>
    </section>
  );
}
