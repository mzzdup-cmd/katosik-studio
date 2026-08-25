"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/FadeIn";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

export function BusinessAbout() {
  return (
    <section id={PUBLIC_SECTIONS.about} className="v2-section-py scroll-mt-20 bg-white md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn><div className="mb-5 h-px w-10 bg-accent" /><h2 className="text-3xl font-medium tracking-tight text-text-primary md:text-5xl">О KATOSIK STUDIO</h2></FadeIn>
        <div className="mt-12 grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <FadeIn><div className="overflow-hidden rounded-[22px] bg-surface-light"><Image src="/about/photo.png" alt="Екатерина Бакаева, основатель KATOSIK STUDIO" width={640} height={800} className="h-auto w-full object-cover" /><div className="p-5"><p className="font-medium text-text-primary">Екатерина Бакаева</p><p className="mt-1 text-sm text-text-muted">Основатель KATOSIK STUDIO</p></div></div></FadeIn>
          <div className="space-y-6">
            <FadeIn delay={.05}><article className="v2-card p-7 md:p-9"><p className="text-xl leading-relaxed text-text-primary">KATOSIK STUDIO — студия цифровой упаковки для офлайн-бизнеса.</p><p className="mt-5 leading-relaxed text-text-muted">Я помогаю привести в порядок площадки, через которые клиент знакомится с компанией: карты, бизнес-каналы, контент и связанные цифровые материалы.</p></article></FadeIn>
            <FadeIn delay={.1}><article className="v2-card p-7 md:p-9"><h3 className="text-xl font-medium text-text-primary">Почему появился KATOSIK AI</h3><p className="mt-5 leading-relaxed text-text-muted">При работе с цифровыми площадками постоянно повторяются одни и те же вопросы: что должно быть в карточке, какие фотографии нужны, что писать в канале, как отвечать клиентам и как использовать AI.</p><p className="mt-4 leading-relaxed text-text-muted">Поэтому я собрала всё в одну последовательную систему, которую можно внедрить самостоятельно внутри бизнеса.</p></article></FadeIn>
            <FadeIn delay={.15}><p className="text-sm leading-relaxed text-text-muted">Работаю с визуальной упаковкой и цифровыми продуктами, проектирую материалы и рабочие системы для бизнеса, использую AI как инструмент для ускорения анализа, контента и производства.</p></FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
