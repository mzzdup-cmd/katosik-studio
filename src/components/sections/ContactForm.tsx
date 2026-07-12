"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <FadeIn>
          <div className="text-center">
            <h2 className="text-3xl font-medium tracking-tight text-ink md:text-5xl md:leading-[1.1]">
              Покажу, как может
              <br />
              выглядеть ваш товар
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/50 md:text-lg">
              Отправьте ссылку на товар или фотографии.
              <br />
              Подготовлю концепцию первого слайда.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-12 rounded-[20px] border border-accent/15 bg-white p-8 shadow-lime md:p-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <span className="text-lg text-accent">✓</span>
                </div>
                <h3 className="text-xl font-medium text-ink">
                  Заявка отправлена
                </h3>
                <p className="mt-2 text-sm text-ink/45">
                  Свяжусь с вами в Telegram в течение 24 часов
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Имя</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Как к вам обращаться"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telegram">Telegram</Label>
                    <Input
                      id="telegram"
                      name="telegram"
                      placeholder="@username"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="link">Ссылка на товар</Label>
                  <Input
                    id="link"
                    name="link"
                    placeholder="Ozon, Wildberries или фото товара"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="comment">Комментарий</Label>
                  <Textarea
                    id="comment"
                    name="comment"
                    placeholder="Расскажите о товаре или пожеланиях к дизайну"
                  />
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full"
                >
                  Получить тестовый дизайн
                </Button>

                <p className="text-center text-xs text-ink/30">
                  Бесплатно · Без обязательств · Ответ в течение 24 часов
                </p>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
