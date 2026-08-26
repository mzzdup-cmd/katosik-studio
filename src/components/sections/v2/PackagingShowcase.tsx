"use client";

import { useState } from "react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ChannelMockup, LandingMockup, TwoGisMockup, YandexMockup } from "./DigitalMockups";

const tabs = [
  { id: "yandex", label: "Яндекс Карты", description: "Карточка помогает быстро понять формат бизнеса, увидеть варианты и перейти к обращению.", items: ["Обложка", "Фотографии", "Информация", "Услуги", "Отзывы"] },
  { id: "2gis", label: "2ГИС", description: "Актуальные данные и услуги собраны в понятной структуре без разночтений.", items: ["Единые данные", "Услуги", "Фото", "Контакты", "Навигация"] },
  { id: "telegram", label: "Telegram", description: "Канал продолжает знакомство: закреп, рубрики и первые публикации работают в одном стиле.", items: ["Аватар", "Описание", "Закреп", "Рубрики", "Первые публикации", "Визуальный стиль"] },
  { id: "landing", label: "Лендинг", description: "Собственная страница раскрывает предложение подробнее и ведёт к понятному действию.", items: ["Hero", "Услуги", "Размещение / тарифы", "Галерея", "О компании", "Контакты"] },
] as const;

export function PackagingShowcase() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("yandex");
  const tab = tabs.find((item) => item.id === active) ?? tabs[0];
  return (
    <section className="v2-section-py bg-surface-light"><div className="mx-auto max-w-7xl px-6 md:px-10"><FadeIn><SectionHeading title="Как может выглядеть цифровая упаковка" subtitle="Не один шаблон для всех. Ниже — примеры того, как можно собрать разные площадки в одном визуальном и смысловом стиле." /></FadeIn><div className="flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Примеры площадок">{tabs.map((item) => <button key={item.id} type="button" role="tab" aria-selected={active===item.id} onClick={() => setActive(item.id)} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${active===item.id?"bg-[#111] text-white":"border border-black/10 bg-white text-text-primary hover:border-black/20"}`}>{item.label}</button>)}</div><div className="mt-6 grid items-center gap-10 rounded-[26px] bg-white p-5 shadow-card md:p-8 lg:grid-cols-[1.25fr_.75fr] lg:p-10"><div role="tabpanel">{active==="yandex"&&<YandexMockup />}{active==="2gis"&&<TwoGisMockup />}{active==="telegram"&&<ChannelMockup />}{active==="landing"&&<LandingMockup />}</div><div><p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">{tab.label}</p><h3 className="mt-4 text-3xl font-medium tracking-tight text-text-primary">Что прорабатывается</h3><p className="mt-5 leading-relaxed text-text-muted">{tab.description}</p><ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{tab.items.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-text-primary"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{item}</li>)}</ul></div></div><p className="mt-6 text-sm text-text-muted">Конкретный состав зависит от бизнеса и текущего состояния площадок.</p></div></section>
  );
}
