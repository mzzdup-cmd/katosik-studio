"use client";

import { motion } from "framer-motion";
import { Building2, Globe, Store, type LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";
import { cn } from "@/lib/utils";
import { V2_EASE, V2_DURATION } from "./motion";

interface DirectionCard {
  icon: LucideIcon;
  title: string;
  tasks: string[];
  result: string;
}

const directions: DirectionCard[] = [
  {
    icon: Store,
    title: "Маркетплейсы",
    tasks: ["Рост продаж", "Аналитика и контент", "Автоматизация процессов"],
    result: "Стабильный рост продаж и понятная система работы.",
  },
  {
    icon: Globe,
    title: "Онлайн-бизнес",
    tasks: ["Telegram и воронки", "Автоматизация", "AI-инструменты"],
    result: "Единая система привлечения и обработки заявок.",
  },
  {
    icon: Building2,
    title: "Оффлайн-бизнес",
    tasks: ["Привлечение клиентов", "Яндекс Карты и отзывы", "Порядок в процессах"],
    result: "Больше клиентов и выстроенная работа команды.",
  },
];

function DirectionCardBlock({ direction }: { direction: DirectionCard }) {
  const Icon = direction.icon;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: V2_DURATION, ease: V2_EASE }}
      className={cn("v2-card v2-card-hover flex flex-col p-8 md:p-10")}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-black/[0.06] bg-surface-light">
        <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
      </div>

      <h3 className="mt-8 text-xl font-medium tracking-tight text-text-primary md:text-2xl">
        {direction.title}
      </h3>

      <div className="mt-8">
        <p className="text-xs font-medium uppercase tracking-wider text-text-subtle">
          Какие задачи решаем
        </p>
        <ul className="mt-3 space-y-2">
          {direction.tasks.map((task) => (
            <li
              key={task}
              className="flex items-start gap-3 text-sm leading-relaxed text-text-primary"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {task}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-black/[0.06] pt-8">
        <p className="text-xs font-medium uppercase tracking-wider text-text-subtle">
          Результат для клиента
        </p>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          {direction.result}
        </p>
      </div>
    </motion.article>
  );
}

export function BusinessDirections() {
  return (
    <section
      id={PUBLIC_SECTIONS.directions}
      data-header-theme="dark"
      className="v2-section-py scroll-mt-20 bg-[#090909] md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            title="Для кого мы работаем"
            subtitle="Мы работаем с компаниями из разных сфер, но для каждой строим систему индивидуально."
            className="[&_h2]:!text-[#FFFFFF] [&_p]:max-w-2xl [&_p]:text-[#C8C8C8]"
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {directions.map((direction, index) => (
            <FadeIn key={direction.title} delay={index * 0.08}>
              <DirectionCardBlock direction={direction} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
