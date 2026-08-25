"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AUDIT_CTA_HREF } from "@/config/public-nav";
import { v2FadeInView } from "./motion";

export function BusinessCTA() {
  return (
    <section className="v2-section-py bg-[#090909]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div {...v2FadeInView(0)} className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-accent">Первый шаг</p>
          <h2 className="mt-6 text-3xl font-medium tracking-tight text-white md:text-5xl lg:text-[3.5rem]">Начните с бесплатного аудита</h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#c8c8c8] md:text-lg">Посмотрю вашу карточку и покажу, что имеет смысл исправить в первую очередь.</p>
          <Button size="lg" className="mt-10 h-[52px] rounded-[14px] px-10 text-base" asChild><a href={AUDIT_CTA_HREF}>Получить аудит</a></Button>
        </motion.div>
      </div>
    </section>
  );
}
