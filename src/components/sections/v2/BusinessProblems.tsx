"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const problems = [
  ["Карточка заполнена не полностью", "Клиент не получает всю необходимую информацию и может уйти искать дальше."],
  ["Фотографии не показывают бизнес", "Фото есть, но они не раскрывают атмосферу, услуги и преимущества."],
  ["Услуги и предложения непонятны", "Человеку приходится самостоятельно разбираться, что именно можно заказать."],
  ["Карты давно не обновлялись", "Информация устаревает, новости отсутствуют, отзывы не используются системно."],
  ["Telegram или MAX есть, но не ведутся", "Канал создан, но нет структуры и понимания, что публиковать."],
  ["Контент каждый раз приходится придумывать с нуля", "На тексты, акции и публикации тратится слишком много времени."],
] as const;

export function BusinessProblems() {
  return (
    <section id={PUBLIC_SECTIONS.problems} className="v2-section-py scroll-mt-20 bg-white md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><SectionHeading title="Что обычно мешает цифровым площадкам работать нормально" /></FadeIn>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map(([title, description], index) => (
            <FadeIn key={title} delay={index * .04}>
              <article className="v2-card v2-card-hover h-full p-7 md:p-8">
                <span className="text-xs font-semibold text-accent">0{index + 1}</span>
                <h3 className="mt-8 text-xl font-medium tracking-tight text-text-primary">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{description}</p>
              </article>
            </FadeIn>
          ))}
        </div>
        <FadeIn><p className="mt-10 rounded-[20px] bg-[#111] px-6 py-6 text-lg leading-relaxed text-white md:px-8">Всё это можно привести в одну понятную систему — самостоятельно или передать первоначальную настройку мне.</p></FadeIn>
      </div>
    </section>
  );
}
