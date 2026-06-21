"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ImageBeforeAfterSlider } from "@/components/shared/ImageBeforeAfterSlider";
import { towelsShowcase } from "@/data/towelsShowcase";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-20">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:gap-14 md:px-10 md:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="md:py-4"
        >
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-ink/40">
            Редизайн карточек маркетплейсов
          </p>

          <h1 className="text-[2rem] font-medium leading-[1.08] tracking-tight text-ink md:text-[3.25rem] lg:text-[3.75rem]">
            Помогаю товарам выглядеть дороже и продавать лучше
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/55 md:text-lg">
            Редизайн карточек для Wildberries и Ozon. Анализирую продукт,
            нахожу сильные стороны и превращаю их в продающий визуал.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="default" size="lg" asChild>
              <a href="#cases">Посмотреть кейсы</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Получить тестовый дизайн</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="flex flex-col items-center justify-center"
        >
          <ImageBeforeAfterSlider
            before={towelsShowcase.before}
            after={towelsShowcase.after}
            className="max-h-[min(62vh,460px)] w-full max-w-[280px]"
          />

          <p className="mt-3 text-center text-xs text-ink/40">
            перетащите ползунок
          </p>
        </motion.div>
      </div>
    </section>
  );
}
