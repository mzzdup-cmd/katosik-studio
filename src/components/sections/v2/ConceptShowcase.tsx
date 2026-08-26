"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { PUBLIC_SECTIONS, AUDIT_CTA_HREF } from "@/config/public-nav";
import {
  ChannelMockup,
  LandingMockup,
  MockupLink,
  TwoGisMockup,
  YandexMockup,
} from "./DigitalMockups";

const concepts = [
  {
    id: "yandex",
    label: "Яндекс Карты",
    description:
      "Карточка бизнеса, в которой клиент сразу понимает, куда он попал, что здесь можно получить и как связаться с компанией.",
    items: [
      "Заполненная информация о бизнесе",
      "Услуги и основные предложения",
      "Фотографии территории и продукта",
      "Отзывы и репутация",
      "Понятный путь к звонку, маршруту или сайту",
    ],
    microcopy: "Демонстрационный концепт оформления",
  },
  {
    id: "2gis",
    label: "2ГИС",
    description:
      "Актуальные данные, услуги, фотографии и контакты собраны в одной понятной карточке.",
    items: [
      "Единые данные",
      "Структура услуг",
      "Визуальная галерея",
      "Навигация и контакты",
      "Отзывы и рейтинг",
    ],
    microcopy: "Демонстрационный концепт оформления",
  },
  {
    id: "telegram",
    label: "Telegram-канал",
    description:
      "Канал становится продолжением бизнеса: здесь можно показывать атмосферу, рассказывать об услугах, публиковать акции и возвращать клиента после первого знакомства.",
    items: [
      "Оформление канала",
      "Описание и закреплённое сообщение",
      "Понятные рубрики",
      "Публикации об услугах и новостях",
      "Акции и полезный контент",
      "Единый визуальный стиль",
    ],
    microcopy:
      "Демонстрационный концепт оформления, а не точная копия интерфейса Telegram",
  },
  {
    id: "landing",
    label: "Лендинг",
    description:
      "Отдельная страница, где клиент может увидеть размещение, фотографии, преимущества, ответы на вопросы и следующий шаг.",
    items: [
      "Первый экран и позиционирование",
      "Варианты размещения",
      "Фотографии",
      "Преимущества",
      "FAQ",
      "CTA и контакты",
    ],
    microcopy: "Реальный preview демонстрационной страницы",
  },
] as const;

type ConceptId = (typeof concepts)[number]["id"];

function ConceptVisual({ id, compact = false }: { id: ConceptId; compact?: boolean }) {
  if (id === "yandex") return <YandexMockup compact={compact} />;
  if (id === "2gis") return <TwoGisMockup compact={compact} />;
  if (id === "telegram") return <ChannelMockup compact={compact} />;
  return <LandingMockup compact={compact} />;
}

function ConceptDetails({ concept }: { concept: (typeof concepts)[number] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#777]">
        {concept.label}
      </p>
      <h3 className="mt-4 text-3xl font-medium text-[#111]">{concept.label}</h3>
      <p className="mt-5 leading-relaxed text-[#555]">{concept.description}</p>
      <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {concept.items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-[#333]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#719200]" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-7 text-xs leading-relaxed text-[#777]">{concept.microcopy}</p>
      {concept.id === "landing" && (
        <div className="mt-7">
          <MockupLink />
        </div>
      )}
    </div>
  );
}

export function ConceptShowcase() {
  const [active, setActive] = useState<ConceptId>("landing");
  const activeConcept =
    concepts.find((concept) => concept.id === active) ?? concepts[3];

  return (
    <section
      id={PUBLIC_SECTIONS.concept}
      className="v2-section-py scroll-mt-20 bg-[#090909] md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <div className="max-w-4xl">
            <span className="rounded-full bg-accent px-4 py-2 text-[10px] font-semibold tracking-[.13em] text-black">
              КОНЦЕПТ
            </span>
            <h2 className="mt-7 text-3xl font-medium tracking-tight text-white md:text-5xl">
              Как может выглядеть цифровая упаковка одного бизнеса
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#aaa] md:text-lg">
              Демонстрационный концепт для турбазы «Лесная точка». Это не
              реальный клиент и не коммерческий кейс.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 hidden lg:block">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Направления цифровой упаковки"
          >
            {concepts.map((concept) => (
              <button
                key={concept.id}
                type="button"
                role="tab"
                aria-selected={active === concept.id}
                aria-controls="concept-panel"
                onClick={() => setActive(concept.id)}
                className={`rounded-full px-5 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active === concept.id
                    ? "bg-accent text-black"
                    : concept.id === "landing"
                      ? "border border-accent/50 bg-[#151515] text-white"
                      : "border border-white/15 bg-[#151515] text-white"
                }`}
              >
                {concept.label}
              </button>
            ))}
          </div>

          <div
            id="concept-panel"
            role="tabpanel"
            className="mt-6 grid items-center gap-10 rounded-[28px] bg-[#f5f5f3] p-8 lg:grid-cols-[1.25fr_.75fr] lg:p-10"
          >
            <ConceptVisual id={activeConcept.id} />
            <ConceptDetails concept={activeConcept} />
          </div>
        </div>

        <div className="mt-12 space-y-7 lg:hidden">
          {concepts.map((concept) => (
            <article
              key={concept.id}
              className={`rounded-[24px] bg-[#f5f5f3] p-4 sm:p-6 ${
                concept.id === "landing" ? "ring-2 ring-accent" : ""
              }`}
            >
              <ConceptVisual id={concept.id} compact />
              <div className="mt-7">
                <ConceptDetails concept={concept} />
              </div>
            </article>
          ))}
        </div>

        <FadeIn>
          <div className="mt-8 rounded-[22px] border border-white/10 bg-[#141414] p-7 md:p-9">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-accent">
              Яндекс Карты + 2ГИС + Telegram + Лендинг
            </p>
            <h3 className="mt-4 text-2xl font-medium text-white">
              Один бизнес — одна понятная система
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#999]">
              Клиент может впервые увидеть компанию в Яндекс Картах или 2ГИС,
              перейти в канал или на сайт и везде получить одинаково понятное
              впечатление о бизнесе.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[22px] border border-white/10 bg-[#141414] p-7 md:flex-row md:items-center md:p-9">
            <div>
              <h3 className="text-2xl font-medium text-white">
                Хотите понять, что сейчас можно улучшить именно у вас?
              </h3>
              <p className="mt-2 text-sm text-[#999]">
                Начните с бесплатного экспресс-аудита карточки на Яндекс Картах.
              </p>
            </div>
            <Button className="rounded-[14px]" asChild>
              <a href={AUDIT_CTA_HREF}>Получить аудит</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
