"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Navigation, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_CTA_HREF, PUBLIC_SECTIONS } from "@/config/public-nav";
import { v2FadeUp } from "./motion";

function DigitalPresenceMockup() {
  return (
    <motion.div {...v2FadeUp(0.14)} className="relative mx-auto h-[430px] w-full max-w-[500px] md:h-[500px]" aria-label="Концепт цифровой упаковки бизнеса">
      <div className="absolute left-0 top-5 w-[78%] rounded-[22px] border border-[#E5E5E5] bg-white p-5 text-[#111] shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)] md:p-7">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold">Яндекс Карты</span>
          <span className="rounded-full bg-[#f3f3f3] px-2.5 py-1 text-[10px]">Открыто</span>
        </div>
        <div className="mt-7 flex gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent"><MapPin className="h-6 w-6" /></div>
          <div>
            <p className="font-semibold">Лесная точка</p>
            <p className="mt-1 text-xs text-[#666]">Турбаза · демонстрационный концепт</p>
            <div className="mt-3 flex items-center gap-1 text-xs"><Star className="h-3.5 w-3.5 fill-[#111]" /> 4,9</div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {["Домики", "Баня", "Маршруты"].map((item) => <div key={item} className="rounded-xl bg-[#f4f4f4] px-2 py-6 text-center text-[10px] text-[#666]">{item}</div>)}
        </div>
      </div>

      <div className="absolute bottom-8 right-0 w-[72%] rounded-[22px] border border-[#2e2e2e] bg-[#151515] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] md:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black"><Navigation className="h-4 w-4" /></div>
          <div><p className="text-sm font-semibold text-white">Лесная точка</p><p className="text-[11px] text-[#888]">Telegram · MAX</p></div>
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[.04] p-4">
          <MessageCircle className="h-4 w-4 text-accent" />
          <p className="mt-3 text-xs leading-relaxed text-[#c8c8c8]">Понятное оформление, полезный контент и единый визуальный язык.</p>
        </div>
      </div>

      <div className="absolute right-5 top-[210px] rounded-full border border-accent/30 bg-[#0d0d0d] px-4 py-2 text-[11px] font-medium text-accent shadow-lime">2ГИС · обновлено</div>
    </motion.div>
  );
}

export function HeroBusiness() {
  return (
    <section className="overflow-hidden bg-[#090909]" data-header-theme="dark">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 md:px-10 md:pb-24 md:pt-36 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-12">
          <div>
            <motion.div {...v2FadeUp(0)} className="v2-badge">KATOSIK STUDIO • ДЛЯ ОФЛАЙН-БИЗНЕСА</motion.div>
            <motion.h1 {...v2FadeUp(0.05)} className="mt-7 max-w-3xl text-[2.5rem] font-medium leading-[1.08] tracking-[-.035em] text-white md:text-[4rem] lg:text-[4.4rem]">
              Чтобы ваш бизнес правильно выглядел <span className="text-accent">там, где его ищут клиенты</span>
            </motion.h1>
            <motion.p {...v2FadeUp(0.1)} className="mt-7 max-w-2xl text-base leading-[1.7] text-[#c8c8c8] md:text-lg">
              Помогаю офлайн-бизнесу привести в порядок Яндекс Карты, 2ГИС, Telegram и MAX — и выстроить понятную систему дальнейшего ведения с помощью AI.
            </motion.p>
            <motion.p {...v2FadeUp(0.13)} className="mt-5 text-xs font-medium uppercase tracking-[.12em] text-[#888]">Яндекс Карты • 2ГИС • Telegram • MAX • AI</motion.p>
            <motion.div {...v2FadeUp(0.17)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-12 rounded-[14px] px-7" asChild><a href={AUDIT_CTA_HREF}>Получить бесплатный аудит</a></Button>
              <Button variant="outlineDark" size="lg" className="h-12 rounded-[14px] px-7" asChild><a href={`/#${PUBLIC_SECTIONS.education}`}>Посмотреть варианты работы</a></Button>
            </motion.div>
          </div>
          <DigitalPresenceMockup />
        </div>
      </div>
    </section>
  );
}
