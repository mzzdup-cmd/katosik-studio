"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QUIZ_CTA_HREF } from "@/config/public-nav";
import { v2FadeUp } from "./motion";

const recommendations = ["CRM", "Telegram Bot", "AI Automation"];

function InsightPanel() {
  return (
    <motion.div
      {...v2FadeUp(0.14)}
      className="w-full rounded-[20px] border border-[#E5E5E5] bg-[#FFFFFF] p-8 md:p-10"
      style={{
        boxShadow:
          "0 32px 80px -24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      <p className="text-[13px] font-semibold tracking-[0.14em] text-[#111111]">
        KATOSIK OS
      </p>

      <div className="mt-8 flex items-center gap-2.5">
        <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
        <p className="text-[15px] font-medium text-[#111111]">
          Анализ компании завершён
        </p>
      </div>

      <div className="mt-10 border-t border-[#EBEBEB] pt-10">
        <p className="text-[13px] font-medium text-[#666666]">
          Индекс эффективности
        </p>
        <p className="mt-4 text-[3rem] font-medium leading-none tracking-[-0.03em] text-[#111111]">
          84{" "}
          <span className="text-[1.375rem] font-normal tracking-normal text-[#999999]">
            / 100
          </span>
        </p>
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[#EBEBEB]">
          <div className="h-full w-[84%] rounded-full bg-accent" />
        </div>
      </div>

      <div className="mt-10 border-t border-[#EBEBEB] pt-10">
        <p className="text-[13px] font-medium text-[#666666]">
          Рекомендуем внедрить
        </p>
        <ul className="mt-5 space-y-3.5">
          {recommendations.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-[16px] font-medium text-[#111111]"
            >
              <Check className="h-4 w-4 shrink-0 text-[#111111]" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 border-t border-[#EBEBEB] pt-10">
        <p className="text-[13px] font-medium text-[#666666]">Экономия времени</p>
        <p className="mt-4 text-[2rem] font-medium leading-tight tracking-[-0.02em] text-[#111111] md:text-[2.25rem]">
          до 17 часов{" "}
          <span className="text-[1rem] font-normal text-[#666666]">/ неделя</span>
        </p>
      </div>

      <Button
        variant="default"
        className="mt-10 h-12 w-full rounded-[14px] text-[14px] font-medium shadow-none hover:bg-[#d4ff33]"
        asChild
      >
        <a href={QUIZ_CTA_HREF}>Получить план</a>
      </Button>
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
