"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  Bath,
  Car,
  Check,
  ChevronDown,
  Flame,
  Menu,
  Route,
  Trees,
  Wifi,
  X,
} from "lucide-react";

const assetBase = "/demo/lesnaya-tochka";

const cabins = [
  {
    name: "Домик для двоих",
    subtitle: "Для пары или спокойного отдыха в одиночку",
    price: "от 6 500 ₽ / ночь",
    image: `${assetBase}/cabin-two.jpg`,
    alt: "Небольшой A-frame домик для двоих среди сосен",
    items: ["Двуспальная кровать", "Мини-кухня", "Санузел", "Тёплый душ", "Терраса", "Wi-Fi"],
    cta: "Уточнить даты",
  },
  {
    name: "Семейный домик",
    subtitle: "Для семьи с детьми или компании до 4 человек",
    price: "от 9 500 ₽ / ночь",
    image: `${assetBase}/cabin-family.jpg`,
    alt: "Семейный деревянный домик с террасой в сосновом лесу",
    items: ["Отдельная спальня", "Дополнительные места", "Кухня", "Санузел", "Обеденная зона", "Терраса"],
    cta: "Посмотреть подробнее",
  },
  {
    name: "Большой дом",
    subtitle: "Для компании до 6 человек",
    price: "от 13 900 ₽ / ночь",
    image: `${assetBase}/cabin-large.jpg`,
    alt: "Большой тёплый дом с просторной террасой среди сосен",
    items: ["Несколько спальных мест", "Кухня", "Санузел", "Большая зона отдыха", "Просторная терраса", "Место для вечера"],
    cta: "Уточнить условия",
  },
];

const amenities = [
  [Bath, "Баня", "Тёплая баня для вечернего отдыха и перезагрузки."],
  [Trees, "Беседки", "Уютные места для отдыха на свежем воздухе."],
  [Flame, "Мангальные зоны", "Отдельные зоны для ужина и вечерних посиделок."],
  [Route, "Прогулочные маршруты", "Лес рядом — для прогулок и смены ритма."],
  [Car, "Парковка", "Удобный подъезд и место для автомобиля."],
  [Trees, "Отдых круглый год", "Летом — свежий воздух, зимой — камерная атмосфера и тёплый дом."],
] as const;

const gallery = [
  [`${assetBase}/hero.jpg`, "Домики турбазы Лесная точка в сосновом лесу на закате"],
  [`${assetBase}/interior-lounge.jpg`, "Тёплый интерьер A-frame домика с видом на лес"],
  [`${assetBase}/interior-bedroom.jpg`, "Спальня деревянного домика с панорамным окном"],
  [`${assetBase}/bathroom.jpg`, "Ванная комната домика с видом на сосны"],
  [`${assetBase}/territory.jpg`, "Общая территория с дорожками и вечерней подсветкой"],
] as const;

const faq = [
  ["Можно ли приехать на одну ночь?", "Да, краткосрочное размещение возможно. Условия зависят от даты и выбранного домика."],
  ["Можно ли с детьми?", "Да. Для семейного отдыха лучше выбрать семейный или большой дом."],
  ["Можно ли с животными?", "Возможность размещения с питомцами уточняется отдельно."],
  ["Есть ли баня?", "Да, баня доступна как дополнительная услуга."],
  ["Есть ли парковка?", "Да, на территории предусмотрено место для автомобилей."],
  ["Как узнать свободные даты?", "Через кнопку заявки или контактный способ связи."],
] as const;

function DemoButton({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6dfc4] focus-visible:ring-offset-2 ${secondary ? "border border-white/45 bg-white/10 text-white hover:bg-white/20" : "bg-[#d6dfc4] text-[#183126] hover:bg-[#e3ead5]"}`}
    >
      {children}
    </a>
  );
}

export function LesnayaTochkaLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<(typeof gallery)[number] | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <main className="lesnaya-demo overflow-x-hidden bg-[#f4f0e8] font-sans text-[#1e2d25] [--forest:#183126] [--milk:#f4f0e8] [--olive:#718267]">
      <section className="relative min-h-[760px] text-white md:min-h-screen">
        <Image src={`${assetBase}/hero.jpg`} alt="Турбаза Лесная точка среди сосен на закате — демонстрационный концепт" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,24,18,.88)_0%,rgba(12,24,18,.57)_48%,rgba(12,24,18,.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,24,18,.62)_0%,transparent_48%)]" />

        <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
          <a href="#top" className="text-sm font-semibold tracking-[.18em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">ЛЕСНАЯ ТОЧКА</a>
          <nav className="hidden items-center gap-7 text-sm text-white/85 lg:flex" aria-label="Навигация демо-лендинга">
            {[['Домики', '#cabins'], ['Территория', '#territory'], ['Удобства', '#amenities'], ['FAQ', '#demo-faq'], ['Контакты', '#demo-form']].map(([label, href]) => <a key={href} href={href} className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">{label}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-white/35 bg-black/20 px-3 py-1.5 text-[10px] font-semibold tracking-[.13em] sm:block">ДЕМО-КОНЦЕПТ</span>
            <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/20 lg:hidden" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </header>

        {menuOpen && <nav className="absolute inset-x-6 top-20 z-30 rounded-3xl bg-[#183126] p-6 shadow-2xl lg:hidden" aria-label="Мобильная навигация">{[['Домики', '#cabins'], ['Территория', '#territory'], ['Удобства', '#amenities'], ['FAQ', '#demo-faq'], ['Контакты', '#demo-form']].map(([label, href]) => <a key={href} href={href} className="block border-b border-white/10 py-3 text-lg last:border-0" onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}

        <div id="top" className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-6 pb-16 md:px-10 md:pb-24">
          <div className="max-w-3xl pt-12">
            <span className="inline-flex rounded-full border border-white/30 bg-black/15 px-4 py-2 text-[10px] font-semibold tracking-[.15em]">ЗАГОРОДНЫЙ ОТДЫХ В СОСНОВОМ ЛЕСУ</span>
            <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[.98] tracking-[-.035em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">Отдых в сосновом лесу без лишней суеты</h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/85 md:text-lg">Уютные домики, баня, беседки и тишина — для спокойных выходных вдвоём, с семьёй или небольшой компанией.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><DemoButton href="#demo-form">Уточнить свободные даты</DemoButton><DemoButton href="#cabins" secondary>Посмотреть домики</DemoButton></div>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/25 pt-6 text-xs text-white/75 md:grid-cols-4"><span>40 минут от города</span><span>Домики для 2–6 гостей</span><span>Баня и беседки</span><span>Отдых круглый год</span></div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div><p className="text-xs font-semibold tracking-[.14em] text-[#718267]">О МЕСТЕ</p><h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">Место, куда приезжают выдохнуть</h2><div className="mt-7 space-y-5 leading-7 text-[#526057]"><p>Лесная точка — это формат спокойного загородного отдыха: отдельные домики, лесная территория, баня, мангальные зоны и всё, что нужно для короткой перезагрузки.</p><p>Сюда приезжают на выходные, на семейный отдых, на мини-отпуск или просто сменить обстановку без долгой дороги.</p></div><div className="mt-9 grid grid-cols-3 gap-3">{["3 варианта размещения", "До 6 гостей", "Круглый год"].map((item) => <div key={item} className="rounded-2xl border border-[#183126]/10 bg-white/55 p-4 text-sm font-medium">{item}</div>)}</div></div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Image src={`${assetBase}/interior-lounge.jpg`} alt="Интерьер домика с тёплым светом и видом на сосновый лес" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></div>
        </div>
      </section>

      <section id="cabins" className="scroll-mt-8 bg-[#e8e4da] px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl"><p className="text-xs font-semibold tracking-[.14em] text-[#718267]">РАЗМЕЩЕНИЕ</p><h2 className="mt-5 font-serif text-4xl md:text-6xl">Выберите свой формат отдыха</h2><p className="mt-5 text-[#5c675f]">Три домика — для разных сценариев поездки.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{cabins.map((cabin) => <article key={cabin.name} className="group overflow-hidden rounded-[2rem] bg-[#faf8f2] shadow-[0_18px_60px_-38px_rgba(24,49,38,.55)]"><div className="relative aspect-[4/3] overflow-hidden"><Image src={cabin.image} alt={cabin.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" /></div><div className="p-7"><h3 className="font-serif text-3xl">{cabin.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-[#667169]">{cabin.subtitle}</p><ul className="mt-6 grid grid-cols-2 gap-3">{cabin.items.map((item) => <li key={item} className="flex gap-2 text-xs text-[#526057]"><Check className="h-4 w-4 shrink-0 text-[#718267]" />{item}</li>)}</ul><p className="mt-7 text-lg font-semibold">{cabin.price}</p><a href="#demo-form" className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#183126] px-5 text-sm font-semibold text-white hover:bg-[#29483a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183126] focus-visible:ring-offset-2">{cabin.cta}</a></div></article>)}</div>
        </div>
      </section>

      <section id="territory" className="scroll-mt-8 px-6 py-24 md:px-10 md:py-32"><div className="relative mx-auto min-h-[620px] max-w-7xl overflow-hidden rounded-[2.25rem]"><Image src={`${assetBase}/territory.jpg`} alt="Территория с деревянными дорожками, домиками и вечерней подсветкой" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#102018]/80 via-transparent to-transparent" /><div className="absolute inset-x-5 bottom-5 max-w-xl rounded-[1.75rem] bg-[#f4f0e8]/95 p-7 backdrop-blur-sm md:inset-x-auto md:bottom-8 md:left-8 md:p-9"><p className="text-xs font-semibold tracking-[.14em] text-[#718267]">ТЕРРИТОРИЯ</p><h2 className="mt-4 font-serif text-3xl md:text-5xl">Пространство, где не нужно никуда спешить</h2><p className="mt-5 text-sm leading-6 text-[#526057]">Домики расположены среди сосен, между ними — прогулочные дорожки, зоны отдыха и мягкое вечернее освещение.</p><ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">{["Лесная территория", "Дорожки и подсветка", "Отдельные зоны отдыха", "Парковка", "Спокойная атмосфера"].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 text-[#718267]" />{item}</li>)}</ul></div></div></section>

      <section id="amenities" className="scroll-mt-8 bg-[#183126] px-6 py-24 text-white md:px-10 md:py-32"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold tracking-[.14em] text-[#bcc9aa]">УДОБСТВА</p><h2 className="mt-5 max-w-3xl font-serif text-4xl md:text-6xl">Всё необходимое для спокойных выходных</h2><div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] bg-white/15 sm:grid-cols-2 lg:grid-cols-3">{amenities.map(([Icon, title, text]) => <article key={title} className="bg-[#183126] p-7 md:p-8"><Icon className="h-6 w-6 text-[#d6dfc4]" /><h3 className="mt-10 font-serif text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-white/65">{text}</p></article>)}</div></div></section>

      <section className="px-6 py-24 md:px-10 md:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20"><div className="grid grid-cols-2 gap-4"><div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[2rem]"><Image src={`${assetBase}/interior-bedroom.jpg`} alt="Спальная зона домика с панорамным видом на лес" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></div><div className="relative aspect-square overflow-hidden rounded-[2rem]"><Image src={`${assetBase}/bathroom.jpg`} alt="Современная ванная комната с ванной и душем" fill sizes="(max-width: 1024px) 50vw, 28vw" className="object-cover" /></div><div className="flex aspect-square items-end rounded-[2rem] bg-[#d9d2c4] p-6"><p className="font-serif text-2xl">Тёплый свет.<br />Натуральное дерево.<br />Тишина за окном.</p></div></div><div><p className="text-xs font-semibold tracking-[.14em] text-[#718267]">ВНУТРИ ДОМИКОВ</p><h2 className="mt-5 font-serif text-4xl md:text-6xl">Внутри — тепло, спокойно и без лишнего</h2><p className="mt-6 leading-7 text-[#526057]">Мы оставили только то, что действительно нужно для отдыха: удобные спальные места, кухня, санузел, тёплый свет и пространство, где хочется задержаться.</p><ul className="mt-8 grid grid-cols-2 gap-3">{["Отдельная спальная зона", "Кухня", "Санузел", "Душ", "Отопление", "Место для отдыха", "Терраса", "Wi-Fi"].map((item) => <li key={item} className="flex gap-2 text-sm"><Check className="h-4 w-4 shrink-0 text-[#718267]" />{item}</li>)}</ul></div></div></section>

      <section className="bg-[#e8e4da] px-6 py-24 md:px-10 md:py-32"><div className="mx-auto max-w-7xl"><h2 className="max-w-3xl font-serif text-4xl md:text-6xl">Когда хочется просто сменить обстановку</h2><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{[[Route,"Недалеко от города","Не нужно тратить полдня на дорогу."],[Trees,"Отдельные домики","Больше приватности и спокойствия."],[Check,"Понятный формат","Сразу видно, где жить, что входит и как забронировать."],[Wifi,"Природа и комфорт","Лес и тишина — вместе с тёплым домом и удобствами."]].map(([Icon,title,text]) => { const IconComponent=Icon as typeof Route; return <article key={title as string} className="rounded-[1.75rem] bg-[#f8f5ee] p-7"><IconComponent className="h-6 w-6 text-[#718267]" /><h3 className="mt-9 font-serif text-2xl">{title as string}</h3><p className="mt-3 text-sm leading-6 text-[#5c675f]">{text as string}</p></article>; })}</div></div></section>

      <section className="px-6 py-24 md:px-10 md:py-32"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold tracking-[.14em] text-[#718267]">ГАЛЕРЕЯ</p><h2 className="mt-5 font-serif text-4xl md:text-6xl">Посмотрите атмосферу</h2><p className="mt-5 text-[#5c675f]">Территория, домики и детали, из которых складывается ощущение отдыха.</p><div className="mt-12 grid gap-4 md:grid-cols-12">{gallery.map((item, index) => <button key={item[0]} type="button" onClick={() => setSelectedImage(item)} className={`group relative min-h-64 overflow-hidden rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183126] ${index === 0 ? "md:col-span-7 md:row-span-2 md:min-h-[620px]" : index === 4 ? "md:col-span-12 md:min-h-[420px]" : "md:col-span-5 md:min-h-[302px]"}`} aria-label={`Открыть изображение: ${item[1]}`}><Image src={item[0]} alt={item[1]} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover transition duration-700 group-hover:scale-[1.025]" /></button>)}</div></div></section>

      <section className="bg-[#183126] px-6 py-24 text-white md:px-10 md:py-32"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold tracking-[.14em] text-[#bcc9aa]">КАК ЭТО РАБОТАЕТ</p><h2 className="mt-5 font-serif text-4xl md:text-6xl">От выбора домика до заезда — четыре шага</h2><ol className="mt-14 grid gap-0 md:grid-cols-4">{["Выберите вариант размещения", "Уточните свободные даты", "Получите подтверждение и детали заезда", "Приезжайте отдыхать"].map((step,index) => <li key={step} className="relative border-l border-white/20 pb-10 pl-7 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-8 md:pt-8"><span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#d6dfc4] text-[10px] font-semibold text-[#183126] md:-top-3 md:left-0">{index+1}</span><p className="max-w-[15rem] font-serif text-xl">{step}</p></li>)}</ol></div></section>

      <section id="demo-faq" className="scroll-mt-8 px-6 py-24 md:px-10 md:py-32"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="text-xs font-semibold tracking-[.14em] text-[#718267]">FAQ</p><h2 className="mt-5 font-serif text-4xl md:text-6xl">Перед поездкой</h2></div><div className="space-y-3">{faq.map(([question,answer]) => <details key={question} className="group rounded-2xl border border-[#183126]/10 bg-white/50"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-5 font-medium md:p-6">{question}<ChevronDown className="h-5 w-5 transition group-open:rotate-180" /></summary><p className="px-5 pb-5 text-sm leading-6 text-[#5c675f] md:px-6 md:pb-6">{answer}</p></details>)}</div></div></section>

      <section id="demo-form" className="scroll-mt-8 px-6 pb-24 md:px-10 md:pb-32"><div className="relative mx-auto overflow-hidden rounded-[2.25rem] bg-[#183126] text-white max-w-7xl"><Image src={`${assetBase}/hero.jpg`} alt="" fill sizes="100vw" className="object-cover opacity-25" /><div className="absolute inset-0 bg-[#183126]/60" /><div className="relative grid gap-12 p-7 md:p-12 lg:grid-cols-[.9fr_1.1fr] lg:p-16"><div><span className="rounded-full border border-white/25 px-3 py-1.5 text-[10px] font-semibold tracking-[.13em]">ДЕМО-ФОРМА</span><h2 className="mt-7 font-serif text-4xl leading-tight md:text-6xl">Иногда лучший план на выходные — просто уехать в лес</h2><p className="mt-5 text-white/70">Выберите домик и уточните свободные даты.</p><a href="#cabins" className="mt-8 inline-flex text-sm font-semibold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Посмотреть домики</a></div><div className="rounded-[1.75rem] bg-[#f4f0e8] p-6 text-[#183126] md:p-8">{submitted ? <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d6dfc4]"><Check /></div><h3 className="mt-5 font-serif text-3xl">Демонстрация отправки</h3><p className="mt-3 max-w-md text-sm leading-6 text-[#5c675f]">Это демонстрационный проект. В реальном лендинге заявка была бы отправлена владельцу бизнеса.</p><button type="button" className="mt-6 text-sm font-semibold underline underline-offset-4" onClick={() => setSubmitted(false)}>Заполнить ещё раз</button></div> : <form onSubmit={handleSubmit} className="space-y-5"><div><label htmlFor="demo-name" className="text-sm font-medium">Имя</label><input id="demo-name" name="name" required className="mt-2 h-12 w-full rounded-xl border border-[#183126]/15 bg-white px-4 outline-none focus:ring-2 focus:ring-[#718267]" /></div><div><label htmlFor="demo-contact" className="text-sm font-medium">Telegram или телефон</label><input id="demo-contact" name="contact" required minLength={5} className="mt-2 h-12 w-full rounded-xl border border-[#183126]/15 bg-white px-4 outline-none focus:ring-2 focus:ring-[#718267]" /></div><div><label htmlFor="demo-comment" className="text-sm font-medium">Комментарий</label><textarea id="demo-comment" name="comment" rows={4} className="mt-2 w-full resize-none rounded-xl border border-[#183126]/15 bg-white p-4 outline-none focus:ring-2 focus:ring-[#718267]" /></div><button type="submit" className="min-h-12 w-full rounded-full bg-[#183126] px-6 text-sm font-semibold text-white hover:bg-[#29483a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183126] focus-visible:ring-offset-2">Уточнить свободные даты</button><p className="text-xs leading-5 text-[#6b756e]">Данные никуда не отправляются и не сохраняются.</p></form>}</div></div></div></section>

      <footer className="bg-[#11251b] px-6 py-12 text-white md:px-10"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3"><div><p className="text-sm font-semibold tracking-[.16em]">ЛЕСНАЯ ТОЧКА</p><p className="mt-3 text-sm text-white/55">Демонстрационный концепт загородного отдыха</p></div><nav className="flex flex-col items-start gap-2 text-sm text-white/70"><a href="#cabins">Домики</a><a href="#territory">Территория</a><a href="#demo-faq">FAQ</a></nav><div className="md:text-right"><p className="text-sm text-white/55">Проект создан KATOSIK STUDIO</p><Link href="/" className="mt-3 inline-flex text-sm font-semibold underline underline-offset-4">Вернуться на KATOSIK STUDIO</Link></div></div><p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs leading-5 text-white/45">«Лесная точка» — демонстрационный концепт KATOSIK STUDIO. Не реальный объект размещения и не коммерческое предложение турбазы.</p></footer>

      {selectedImage && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label="Просмотр изображения" onClick={() => setSelectedImage(null)}><button type="button" onClick={() => setSelectedImage(null)} className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Закрыть изображение"><X /></button><div className="relative h-[80vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}><Image src={selectedImage[0]} alt={selectedImage[1]} fill sizes="100vw" className="object-contain" /></div></div>}
    </main>
  );
}
