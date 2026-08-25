"use client";

import { Bot, MapPinned, MessageSquareText, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const directions = [
  [MapPinned, "Яндекс Карты + 2ГИС", ["Карточка и информация", "Фотографии", "Услуги", "Отзывы"]],
  [MessageSquareText, "Telegram + MAX", ["Создание и оформление", "Структура", "Контент", "Дальнейшее ведение"]],
  [Sparkles, "AI для бизнеса", ["Тексты и посты", "Акции и ответы клиентам", "Визуалы", "Рабочие задачи"]],
] as const;

export function KatosikAI() {
  return (
    <section id={PUBLIC_SECTIONS.education} className="v2-section-py scroll-mt-20 bg-[#090909] md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><div className="v2-badge"><Bot className="h-3.5 w-3.5" /> KATOSIK AI</div><h2 className="mt-6 max-w-3xl text-3xl font-medium tracking-tight text-white md:text-5xl">Цифровая упаковка бизнеса</h2><p className="mt-5 max-w-3xl text-base leading-relaxed text-[#c8c8c8] md:text-lg">Пошаговая система для владельца или сотрудника, чтобы самостоятельно привести в порядок основные цифровые площадки бизнеса и дальше понимать, как их вести.</p></div>
            <div className="rounded-[20px] border border-accent/30 bg-accent/10 p-6 lg:min-w-52"><p className="text-xs uppercase tracking-wider text-[#aaa]">Стоимость</p><p className="mt-2 text-3xl font-medium text-white">9 990 ₽</p></div>
          </div>
        </FadeIn>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {directions.map(([Icon, title, items], index) => <FadeIn key={title} delay={index * .06}><article className="h-full rounded-[22px] border border-white/10 bg-[#141414] p-7 md:p-8"><Icon className="h-6 w-6 text-accent" /><h3 className="mt-7 text-xl font-medium text-white">{title}</h3><ul className="mt-5 space-y-2.5">{items.map((item) => <li key={item} className="flex gap-3 text-sm text-[#c8c8c8]"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{item}</li>)}</ul></article></FadeIn>)}
        </div>
        <FadeIn><div className="mt-10 grid gap-8 rounded-[22px] border border-white/10 p-7 md:grid-cols-[1.2fr_.8fr] md:p-9"><div><p className="text-xl font-medium leading-relaxed text-white">Вы не просто получаете уроки — по ходу обучения внедряете всё в свой бизнес.</p><p className="mt-4 text-sm leading-relaxed text-[#999]">Telegram-бот · последовательное прохождение · доступ без установленного срока окончания · доступ сотруднику по согласованию · обновляемые материалы · FAQ · вопрос эксперту · три бонуса</p></div><div className="flex items-center md:justify-end"><Button size="lg" className="w-full rounded-[14px] md:w-auto" asChild><a href="https://t.me/katosik_studio" target="_blank" rel="noreferrer">Узнать подробнее</a></Button></div></div></FadeIn>
      </div>
    </section>
  );
}
