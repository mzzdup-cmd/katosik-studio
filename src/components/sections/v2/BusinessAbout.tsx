"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/FadeIn";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const founderPhoto = {
  src: "/about/photo.png",
  width: 640,
  height: 800,
};

const aboutBlocks = [
  {
    title: "Кто мы",
    text: "KATOSIK STUDIO — команда, которая помогает бизнесу выстроить систему роста: от первой заявки до масштабирования процессов.",
  },
  {
    title: "Чем занимаемся",
    text: "Анализируем процессы, находим точки роста и внедряем решения для маркетплейсов, онлайн- и оффлайн-бизнеса.",
  },
  {
    title: "Почему начали",
    text: "Мы видели, как компании теряют деньги и время из-за хаоса в процессах, разрозненных инструментов и отсутствия понятного плана.",
  },
  {
    title: "Что внедряем",
    text: "Telegram-воронки, CRM, автоматизацию заявок, AI-инструменты, аналитику и контент-системы для маркетплейсов.",
  },
  {
    title: "Почему нам можно доверять",
    text: "Работаем прозрачно: сначала диагностика, затем персональный план и поэтапное внедрение. Каждый шаг понятен и измерим.",
  },
];

export function BusinessAbout() {
  return (
    <section
      id={PUBLIC_SECTIONS.about}
      data-header-theme="dark"
      className="v2-section-py scroll-mt-20 bg-[#090909] md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-5 h-px w-10 bg-accent" />
          <h2 className="text-3xl font-medium tracking-tight text-[#FFFFFF] md:text-5xl md:leading-[1.1]">
            О компании
          </h2>
        </FadeIn>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <FadeIn delay={0.06}>
            <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-[20px] border border-[#333333] lg:mx-0">
              <Image
                src={founderPhoto.src}
                alt="Основатель KATOSIK STUDIO"
                width={founderPhoto.width}
                height={founderPhoto.height}
                className="h-auto w-full object-cover"
                priority={false}
              />
            </div>
          </FadeIn>

          <div className="grid gap-6 sm:grid-cols-2">
            {aboutBlocks.map((block, index) => (
              <FadeIn key={block.title} delay={0.08 + index * 0.06}>
                <article className="rounded-[16px] border border-[#333333] bg-[#141414] p-6 md:p-7">
                  <h3 className="text-lg font-medium tracking-tight text-[#FFFFFF] md:text-xl">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8] md:text-[15px]">
                    {block.text}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
