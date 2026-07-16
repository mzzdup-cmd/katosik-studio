"use client";

import { motion } from "framer-motion";
import { BarChart3, Bot, TrendingDown, Workflow, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS, QUIZ_CTA_HREF } from "@/config/public-nav";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_EASE } from "./motion";

const problems: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: TrendingDown,
    title: "Мало клиентов и потеря заявок",
    description:
      "Находим, где бизнес теряет клиентов, и настраиваем каналы, через которые заявки не пропадают.",
  },
  {
    icon: Workflow,
    title: "Хаос в процессах и нехватка времени",
    description:
      "Выстраиваем понятную систему работы и автоматизируем рутину, чтобы освободить время команды.",
  },
  {
    icon: BarChart3,
    title: "Нет понимания, куда двигаться дальше",
    description:
      "Проводим диагностику бизнеса и составляем понятный план развития.",
  },
  {
    icon: Bot,
    title: "Не знаете, как использовать AI",
    description:
      "Подбираем только те AI-инструменты, которые действительно принесут пользу именно вашему бизнесу.",
  },
];

function ProblemCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: V2_DURATION, ease: V2_EASE }}
      className={cn("v2-card v2-card-hover flex h-full flex-col p-8 md:p-10")}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-black/[0.06] bg-surface-light">
        <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
      </div>
      <h3 className="mt-6 text-lg font-medium tracking-tight text-text-primary md:text-xl">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted md:text-[15px]">
        {description}
      </p>
    </motion.article>
  );
}

export function BusinessProblems() {
  return (
    <section
      id={PUBLIC_SECTIONS.problems}
      data-header-theme="light"
      className="v2-section-py scroll-mt-20 bg-surface-light md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            title="Какие проблемы мы решаем"
            subtitle="Большинство компаний теряют деньги не потому, что у них плохой продукт. Чаще всего причина — в процессах, коммуникации и отсутствии системы."
            className="[&_h2]:text-text-primary [&_p]:max-w-3xl [&_p]:text-text-muted"
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {problems.map((problem, index) => (
            <FadeIn key={problem.title} delay={index * 0.08}>
              <ProblemCard
                icon={problem.icon}
                title={problem.title}
                description={problem.description}
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.32}>
          <div className="mt-16 text-center md:mt-20">
            <Button variant="default" size="lg" className="rounded-[14px]" asChild>
              <a href={QUIZ_CTA_HREF}>Начать диагностику</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
