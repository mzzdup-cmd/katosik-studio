"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { QUIZ_CTA_HREF } from "@/config/public-nav";
import { v2FadeInView } from "./motion";

export function BusinessCTA() {
  return (
    <section className="v2-section-py bg-[#090909]" data-header-theme="dark">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          {...v2FadeInView(0)}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-medium tracking-tight text-[#FFFFFF] md:text-5xl md:leading-[1.08] lg:text-[3.5rem]">
            Получите персональный план развития бизнеса
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#C8C8C8] md:mt-8 md:text-lg">
            Ответьте на несколько вопросов — мы покажем, с чего начать именно
            вашему бизнесу.
          </p>
          <div className="mt-10 md:mt-12">
            <Button
              variant="default"
              size="lg"
              className="h-[52px] rounded-[14px] px-10 text-base shadow-lime"
              asChild
            >
              <a href={QUIZ_CTA_HREF}>Начать диагностику</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
