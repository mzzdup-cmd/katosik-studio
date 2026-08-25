"use client";

import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const questions = [
  ["Подойдёт ли обучение, если я вообще не разбираюсь в AI?", "Да, материалы рассчитаны на базовый уровень."],
  ["Можно ли передать обучение сотруднику?", "Да, дополнительный доступ сотруднику можно открыть по согласованию."],
  ["Сколько действует доступ?", "Доступ предоставляется без установленного срока окончания."],
  ["Можно ли заказать только оформление?", "Да."],
  ["Можно ли заказать только Яндекс Карты или Telegram?", "Можно обсудить отдельный объём."],
  ["Сколько занимает оформление под ключ?", "Обычно 5–14 дней после получения необходимых материалов."],
  ["Что если интерфейсы сервисов изменятся?", "Актуальные существенные изменения добавляются в обновляемые материалы."],
  ["Можно ли заказать лендинг отдельно?", "Да."],
] as const;

export function FAQ() {
  return (
    <section id={PUBLIC_SECTIONS.faq} className="v2-section-py scroll-mt-20 bg-surface-light md:scroll-mt-24">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <FadeIn><SectionHeading title="Частые вопросы" /></FadeIn>
        <div className="space-y-3">{questions.map(([question, answer], index) => <FadeIn key={question} delay={index * .025}><details className="group rounded-[18px] border border-black/[.06] bg-white"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-5 font-medium text-text-primary md:p-6">{question}<ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" /></summary><p className="px-5 pb-5 leading-relaxed text-text-muted md:px-6 md:pb-6">{answer}</p></details></FadeIn>)}</div>
      </div>
    </section>
  );
}
