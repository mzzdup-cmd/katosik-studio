"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Check, CheckCircle2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/shared/FadeIn";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

const checks = ["Основная информация", "Фотографии", "Услуги / товары", "Отзывы и репутация", "Путь клиента до обращения"];
const results = ["Общая оценка", "Оценки основных блоков", "Главная точка роста", "Три приоритетных изменения", "Варианты дальнейшего внедрения"];

function AuditPreview() {
  return (
    <div className="relative mx-auto h-[330px] max-w-[420px] md:h-[390px]" aria-label="Превью трёхстраничного PDF-аудита">
      {[2, 1, 0].map((page) => (
        <div
          key={page}
          className="absolute inset-x-0 mx-auto h-[310px] w-[76%] rounded-[18px] border border-black/10 bg-white p-6 shadow-[0_25px_60px_-28px_rgba(0,0,0,.35)] md:h-[360px]"
          style={{ transform: `translate(${page * 18}px, ${page * 14}px) rotate(${page * 2 - 2}deg)`, zIndex: 3 - page }}
        >
          <div className="flex items-center justify-between"><span className="text-[10px] font-semibold tracking-wider">KATOSIK STUDIO</span><FileText className="h-4 w-4" /></div>
          <p className="mt-8 text-xs text-text-subtle">ЭКСПРЕСС-АУДИТ</p>
          <p className="mt-2 text-xl font-medium">Карточка бизнеса</p>
          <div className="mt-8 flex items-end gap-3"><span className="text-5xl font-medium">7.4</span><span className="pb-1 text-sm text-text-muted">из 10</span></div>
          <div className="mt-8 space-y-3">{[82, 64, 74].map((width) => <div key={width} className="h-2 rounded-full bg-[#ececec]"><div className="h-full rounded-full bg-accent" style={{ width: `${width}%` }} /></div>)}</div>
          <p className="mt-8 text-[10px] text-text-subtle">Демонстрационный вид отчёта</p>
        </div>
      ))}
    </div>
  );
}

export function BusinessQuickCheck() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: formData.get("companyName"),
          yandexMapsUrl: formData.get("yandexMapsUrl"),
          contact: formData.get("contact"),
          consent: formData.get("consent") === "on",
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "Не удалось отправить заявку");
        return;
      }
      form.reset();
      setSuccess(true);
    } catch {
      setError("Не удалось отправить заявку. Попробуйте ещё раз позже.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id={PUBLIC_SECTIONS.audit} className="v2-section-py scroll-mt-20 bg-surface-light md:scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <FadeIn>
            <div>
              <span className="v2-badge !text-[#111]">ГЛАВНЫЙ СТАРТ</span>
              <h2 className="mt-6 text-3xl font-medium tracking-tight text-text-primary md:text-5xl">Бесплатный экспресс-аудит вашей карточки</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted md:text-lg">Посмотрю, как сейчас выглядит ваш бизнес в Яндекс Картах, и покажу основные точки, которые можно улучшить.</p>
              <AuditPreview />
            </div>
          </FadeIn>

          <FadeIn delay={.08}>
            <div className="v2-card p-6 md:p-9">
              <div className="grid gap-7 sm:grid-cols-2">
                <div><p className="text-sm font-semibold text-text-primary">Что проверяется</p><ul className="mt-4 space-y-2.5">{checks.map((item) => <li key={item} className="flex gap-2 text-sm text-text-muted"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{item}</li>)}</ul></div>
                <div><p className="text-sm font-semibold text-text-primary">Что вы получите</p><ul className="mt-4 space-y-2.5">{results.map((item) => <li key={item} className="flex gap-2 text-sm text-text-muted"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{item}</li>)}</ul></div>
              </div>

              {success ? (
                <div className="mt-9 rounded-[18px] border border-accent/40 bg-accent/10 p-7 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#6f8f00]" />
                  <h3 className="mt-4 text-xl font-medium text-text-primary">Заявка отправлена</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">Я получила данные и свяжусь с вами по указанному контакту.</p>
                  <button type="button" className="mt-5 text-sm font-medium underline underline-offset-4" onClick={() => setSuccess(false)}>Отправить ещё одну карточку</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                  <div className="space-y-2"><Label htmlFor="companyName" className="text-text-primary">Название компании</Label><Input id="companyName" name="companyName" required minLength={2} className="bg-surface-light text-text-primary" /></div>
                  <div className="space-y-2"><Label htmlFor="yandexMapsUrl" className="text-text-primary">Ссылка на Яндекс Карты</Label><Input id="yandexMapsUrl" name="yandexMapsUrl" type="url" inputMode="url" required placeholder="https://yandex.ru/maps/..." className="bg-surface-light text-text-primary" /></div>
                  <div className="space-y-2"><Label htmlFor="contact" className="text-text-primary">Telegram или телефон</Label><Input id="contact" name="contact" required minLength={5} placeholder="@username или +7..." className="bg-surface-light text-text-primary" /></div>
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-text-muted">
                    <input name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#111]" />
                    <span>Я согласен(на) с обработкой персональных данных и <Link href="/privacy" target="_blank" className="font-medium text-text-primary underline underline-offset-2">Политикой конфиденциальности</Link></span>
                  </label>
                  <Button type="submit" size="lg" disabled={isSubmitting} className="h-13 w-full rounded-[14px]">{isSubmitting ? "Отправка…" : "Отправить на аудит"}</Button>
                  {error && <p className="text-center text-sm text-red-600" role="alert">{error}</p>}
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
