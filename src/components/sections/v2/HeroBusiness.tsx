"use client";

import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QUIZ_CTA_HREF } from "@/config/public-nav";
import { cn } from "@/lib/utils";
import { v2FadeUp } from "./motion";

const recommendations = [
  "Автоматизация заявок",
  "Telegram-воронка",
  "AI-ассистент для команды",
];

const analysisSteps = [
  {
    label: "Процессы",
    state: "done" as const,
    detail: "Карта процессов готова",
    tags: ["Заявки", "Склад", "Отчёты"],
  },
  {
    label: "Коммуникации",
    state: "active" as const,
    detail: "Настройка каналов связи",
    tags: ["Telegram", "Формы", "CRM"],
  },
  {
    label: "Автоматизация",
    state: "pending" as const,
    detail: "Следующий этап",
    tags: ["Боты", "AI", "Уведомления"],
  },
];

const metrics = [
  { label: "Каналы заявок", value: "3 подключено", progress: 75 },
  { label: "Скорость ответа", value: "Улучшено", progress: 60 },
  { label: "Автоматизация", value: "2 из 5", progress: 40 },
];

const activity = [
  "Подключена форма заявок на сайте",
  "Настроен Telegram-бот для первичных ответов",
  "Добавлена аналитика по источникам лидов",
];

function MiniBarChart({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="flex h-8 items-end gap-1">
      {[2, 4, 3, 5, 4, 6, 5].map((height, index) => (
        <div
          key={index}
          className={cn(
            "w-1.5 rounded-sm",
            index <= activeIndex ? "bg-accent" : "bg-[#E8E8E8]"
          )}
          style={{ height: `${height * 3}px` }}
        />
      ))}
    </div>
  );
}

function StepIndicator({ state }: { state: "done" | "active" | "pending" }) {
  if (state === "done") {
    return (
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#111111]">
        <Check className="h-3 w-3 text-white" strokeWidth={2.5} />
      </div>
    );
  }
  if (state === "active") {
    return (
      <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-[#F0FFD6]">
        <div className="h-2 w-2 rounded-full bg-accent" />
      </div>
    );
  }
  return (
    <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#D0D0D0] bg-[#F5F5F5]">
      <Circle className="h-2 w-2 fill-[#CCCCCC] text-[#CCCCCC]" />
    </div>
  );
}

function InsightPanel() {
  return (
    <motion.div
      {...v2FadeUp(0.14)}
      className="w-full overflow-hidden rounded-[20px] border border-[#E5E5E5] bg-white"
      style={{
        boxShadow:
          "0 32px 80px -24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex items-center justify-between border-b border-[#EEEEEE] px-5 py-4 md:px-6">
        <div>
          <p className="text-[13px] font-medium text-[#111111]">Анализ бизнеса</p>
          <p className="mt-0.5 text-[11px] text-[#666666]">Проект: онлайн-магазин</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-[#EEEEEE] bg-[#F8F8F8] px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="text-[11px] font-medium text-[#505050]">Активен</span>
        </div>
      </div>

      <div className="border-b border-[#EEEEEE] bg-[#FAFAFA] px-5 py-3.5 md:px-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#666666]">
            Фокус сейчас
          </p>
          <span className="rounded-full bg-[#F0FFD6] px-2 py-0.5 text-[10px] font-medium text-[#111111]">
            Этап 2
          </span>
        </div>
        <p className="mt-1.5 text-[13px] font-medium text-[#111111]">
          Настройка Telegram-воронки и обработки заявок
        </p>
      </div>

      <div className="border-b border-[#EEEEEE] px-5 py-5 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[12px] font-medium uppercase tracking-wider text-[#666666]">
            Прогресс анализа
          </p>
          <p className="text-[12px] font-medium text-[#111111]">2 из 3</p>
        </div>
        <div className="mt-3 flex gap-1.5">
          <div className="h-1.5 flex-1 rounded-full bg-accent" />
          <div className="h-1.5 flex-1 rounded-full bg-accent" />
          <div className="h-1.5 flex-1 rounded-full bg-[#E8E8E8]" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 border-b border-[#EEEEEE] px-5 py-4 md:px-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-[10px] border border-[#F0F0F0] bg-[#FAFAFA] p-2.5">
            <p className="text-[10px] font-medium uppercase tracking-wide text-[#666666]">
              {metric.label}
            </p>
            <p className="mt-1 text-[12px] font-semibold text-[#111111]">{metric.value}</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#E8E8E8]">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${metric.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-0 border-b border-[#EEEEEE] px-5 py-2 md:px-6">
        {analysisSteps.map((step) => (
          <div
            key={step.label}
            className="border-b border-[#F0F0F0] py-4 last:border-b-0"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <StepIndicator state={step.state} />
                <div>
                  <p className="text-[14px] font-medium text-[#111111]">{step.label}</p>
                  <p className="text-[11px] text-[#666666]">{step.detail}</p>
                </div>
              </div>
              <MiniBarChart
                activeIndex={
                  step.state === "done" ? 6 : step.state === "active" ? 4 : 1
                }
              />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 pl-8">
              {step.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#EEEEEE] bg-[#F8F8F8] px-2 py-0.5 text-[10px] font-medium text-[#505050]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-b border-[#EEEEEE] px-5 py-4 md:px-6">
        <p className="text-[12px] font-medium uppercase tracking-wider text-[#666666]">
          Последние изменения
        </p>
        <ul className="mt-3 space-y-2">
          {activity.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[12px] leading-relaxed text-[#505050]"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-5 py-5 md:px-6">
        <p className="text-[12px] font-medium uppercase tracking-wider text-[#666666]">
          Рекомендуемые действия
        </p>
        <ul className="mt-4 space-y-2.5">
          {recommendations.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-[12px] border border-[#F0F0F0] bg-[#FAFAFA] px-3 py-2.5 text-[13px] font-medium text-[#111111]"
            >
              <Check className="h-3.5 w-3.5 shrink-0 text-[#111111]" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-right text-[10px] text-[#999999]">
          Обновлено сегодня, 14:32
        </p>
      </div>
    </motion.div>
  );
}

const primaryButtonClass =
  "h-[46px] rounded-[14px] px-6 text-[14px] font-medium shadow-none hover:bg-[#d4ff33]";

export function HeroBusiness() {
  return (
    <section className="bg-[#090909]" data-header-theme="dark">
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[3fr_2fr] lg:gap-10 xl:gap-12">
          <div className="flex flex-col justify-center lg:pr-4">
            <motion.div
              {...v2FadeUp(0)}
              className="inline-flex w-fit rounded-full border border-[#333333] bg-[#141414] px-3.5 py-1.5"
            >
              <span className="text-[11px] font-semibold tracking-[0.08em] text-[#EAEAEA]">
                KATOSIK STUDIO
              </span>
            </motion.div>

            <motion.h1
              {...v2FadeUp(0.06)}
              className="mt-7 text-[2.125rem] font-medium leading-[1.14] tracking-[-0.02em] text-[#FFFFFF] md:mt-8 md:text-[3.25rem] md:leading-[1.1] lg:text-[3.75rem] lg:leading-[1.08] xl:text-[4rem]"
            >
              <span className="text-[#FFFFFF]">Превращаем хаос</span>
              <br />
              в <span className="text-accent">систему</span>.
              <br />
              <br />
              <span className="text-[#FFFFFF]">
                Чтобы ваш бизнес
                <br />
                приносил больше прибыли,
                <br />
                а забирал меньше времени.
              </span>
            </motion.h1>

            <motion.p
              {...v2FadeUp(0.12)}
              className="mt-7 max-w-[34rem] text-[16px] font-normal leading-[1.65] text-[#C8C8C8] md:mt-8 md:text-[17px] md:leading-[1.7] lg:text-[18px]"
            >
              Мы анализируем процессы компании, находим точки роста и создаём
              систему, которая помогает бизнесу работать быстрее, эффективнее и
              прибыльнее.
            </motion.p>

            <motion.div {...v2FadeUp(0.18)} className="mt-9 md:mt-10">
              <Button
                variant="default"
                className={primaryButtonClass}
                asChild
              >
                <a href={QUIZ_CTA_HREF}>Получить персональный план развития</a>
              </Button>
            </motion.div>
          </div>

          <div className="flex w-full items-center lg:justify-end">
            <div className="w-full lg:max-w-[440px]">
              <InsightPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
