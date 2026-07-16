"use client";

import { motion } from "framer-motion";
import {
  Bot,
  ClipboardList,
  Rocket,
  Search,
  Settings2,
} from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PUBLIC_SECTIONS } from "@/config/public-nav";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_EASE } from "./motion";

const steps = [
  {
    icon: Search,
    title: "Диагностика",
    step: "01",
    description: "Анализируем текущую ситуацию.",
  },
  {
    icon: ClipboardList,
    title: "План развития",
    step: "02",
    description: "Готовим план развития.",
  },
  {
    icon: Settings2,
    title: "Внедрение",
    step: "03",
    description: "Внедряем изменения.",
  },
  {
    icon: Bot,
    title: "Автоматизация",
    step: "04",
    description: "Автоматизируем рутинные процессы.",
  },
  {
    icon: Rocket,
    title: "Рост бизнеса",
    step: "05",
    description: "Масштабируем результат.",
  },
];

function ProcessStep({
  icon: Icon,
  title,
  step,
  description,
  index,
}: {
  icon: typeof Search;
  title: string;
  step: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: V2_DURATION, ease: V2_EASE }}
      className={cn(
        "v2-card v2-card-hover relative flex flex-col p-8 md:p-10",
        index < steps.length - 1 &&
          "lg:after:absolute lg:after:top-1/2 lg:after:-right-4 lg:after:hidden lg:after:h-px lg:after:w-8 lg:after:-translate-y-1/2 lg:after:bg-black/[0.08] xl:after:block"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-black/[0.06] bg-surface-light">
          <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
        </div>
        <span className="text-xs font-medium tracking-wider text-text-subtle">
          {step}
        </span>
      </div>
      <h3 className="mt-8 text-lg font-medium tracking-tight text-text-primary md:text-xl">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-text-muted">{description}</p>
    </motion.div>
  );
}

export function BusinessProcess() {
  return (
    <section
      id={PUBLIC_SECTIONS.process}
      data-header-theme="light"
      className="v2-section-py scroll-mt-20 bg-surface-white md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            title="Как проходит работа"
            subtitle="Пять последовательных шагов — от диагностики до устойчивого роста."
            className="[&_h2]:text-text-primary [&_p]:max-w-2xl [&_p]:text-text-muted"
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.06}>
              <ProcessStep {...item} index={index} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
