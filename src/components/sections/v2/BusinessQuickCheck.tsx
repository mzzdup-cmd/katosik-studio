"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QUIZ_SECTION_ID } from "@/config/quiz";
import { cn } from "@/lib/utils";
import { V2_DURATION, v2FadeInView, v2StepTransition } from "./motion";

type BusinessType = "marketplace" | "online" | "offline";

type Answers = {
  business: BusinessType | null;
  businessLabel: string | null;
  concern: string | null;
  hasWebsite: "yes" | "no" | null;
  hasTelegram: "yes" | "no" | null;
  contactTelegram: string;
};

const TOTAL_STEPS = 5;

const businessOptions: { id: BusinessType; label: string }[] = [
  { id: "marketplace", label: "Продавец на маркетплейсе" },
  { id: "online", label: "Онлайн-бизнес" },
  { id: "offline", label: "Оффлайн-бизнес" },
];

const concernsByBusiness: Record<BusinessType, string[]> = {
  marketplace: [
    "Нет продаж",
    "Мало заказов",
    "Низкая конверсия",
    "Не понимаю что делать дальше",
  ],
  online: [
    "Мало заявок",
    "Нет системы",
    "Нет Telegram",
    "Хочу внедрить AI",
  ],
  offline: [
    "Мало клиентов",
    "Плохие отзывы",
    "Нет сайта",
    "Нет Telegram",
  ],
};

function OptionButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full rounded-[16px] border px-5 py-4 text-left text-[15px] font-medium transition-all duration-300",
        selected
          ? "border-accent bg-accent/10 text-text-primary shadow-lime"
          : "border-black/[0.06] bg-surface-light text-text-primary hover:border-black/[0.12] hover:bg-surface-white"
      )}
    >
      {label}
    </button>
  );
}

const quizHighlights = ["2 минуты", "Бесплатно", "Без звонков"];

export function BusinessQuickCheck() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answers>({
    business: null,
    businessLabel: null,
    concern: null,
    hasWebsite: null,
    hasTelegram: null,
    contactTelegram: "",
  });

  const concernOptions = useMemo(() => {
    if (!answers.business) return [];
    return concernsByBusiness[answers.business];
  }, [answers.business]);

  const canSubmit = answers.contactTelegram.trim().length > 0;
  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  const goNext = () => setStep((current) => Math.min(current + 1, TOTAL_STEPS - 1));
  const goBack = () => setStep((current) => Math.max(current - 1, 0));

  const handleBusinessSelect = (id: BusinessType, label: string) => {
    setAnswers((prev) => ({
      ...prev,
      business: id,
      businessLabel: label,
      concern: null,
    }));
    setTimeout(goNext, 180);
  };

  const handleConcernSelect = (concern: string) => {
    setAnswers((prev) => ({ ...prev, concern }));
    setTimeout(goNext, 180);
  };

  const handleYesNo = (
    field: "hasWebsite" | "hasTelegram",
    value: "yes" | "no"
  ) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    setTimeout(goNext, 180);
  };

  const handleSubmit = async () => {
    if (!canSubmit || isSubmitting) return;
    if (
      !answers.business ||
      !answers.businessLabel ||
      !answers.concern ||
      !answers.hasWebsite ||
      !answers.hasTelegram
    ) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business: answers.business,
          businessLabel: answers.businessLabel,
          concern: answers.concern,
          hasWebsite: answers.hasWebsite,
          hasTelegram: answers.hasTelegram,
          contactTelegram: answers.contactTelegram.trim(),
        }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setSubmitError(data.error ?? "Не удалось отправить заявку");
        return;
      }

      router.push("/spasibo");
    } catch {
      setSubmitError("Не удалось отправить заявку");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={QUIZ_SECTION_ID}
      data-header-theme="dark"
      className="v2-section-py scroll-mt-20 bg-[#090909] md:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          {...v2FadeInView(0)}
          className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
        >
          <div className="mx-auto mb-6 inline-flex rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5">
            <span className="text-xs font-medium tracking-wide text-accent">
              Мини-диагностика
            </span>
          </div>
          <h2 className="text-3xl font-medium tracking-tight text-[#FFFFFF] md:text-4xl md:leading-[1.12] lg:text-[2.75rem]">
            Получите персональный план развития бизнеса
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#C8C8C8] md:text-lg">
            Ответьте всего на несколько вопросов — мы покажем, с чего стоит
            начать именно вашему бизнесу.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {quizHighlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#333333] bg-[#141414] px-3 py-1 text-xs font-medium text-[#C8C8C8]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...v2FadeInView(0.08)}
          className="v2-card mx-auto max-w-[900px] overflow-hidden border-accent/15 p-8 ring-1 ring-accent/20 md:p-12 lg:p-14"
          style={{
            boxShadow:
              "0 40px 88px -32px rgba(0,0,0,0.55), 0 0 0 1px rgba(200,255,0,0.12)",
          }}
        >
          <div className="mb-10">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-text-primary">
                Шаг {step + 1} из {TOTAL_STEPS}
              </p>
              <p className="text-xs font-medium text-accent">{Math.round(progress)}%</p>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: V2_DURATION }}
              />
            </div>
          </div>

          <div className="min-h-[280px] md:min-h-[300px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="step-0" {...v2StepTransition} className="space-y-5">
                  <h3 className="text-xl font-medium tracking-tight text-text-primary md:text-2xl">
                    Какой у вас бизнес?
                  </h3>
                  <div className="space-y-3">
                    {businessOptions.map((option) => (
                      <OptionButton
                        key={option.id}
                        label={option.label}
                        selected={answers.business === option.id}
                        onClick={() => handleBusinessSelect(option.id, option.label)}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 1 && answers.business && (
                <motion.div key="step-1" {...v2StepTransition} className="space-y-5">
                  <h3 className="text-xl font-medium tracking-tight text-text-primary md:text-2xl">
                    Что сейчас беспокоит больше всего?
                  </h3>
                  <div className="space-y-3">
                    {concernOptions.map((option) => (
                      <OptionButton
                        key={option}
                        label={option}
                        selected={answers.concern === option}
                        onClick={() => handleConcernSelect(option)}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step-2" {...v2StepTransition} className="space-y-5">
                  <h3 className="text-xl font-medium tracking-tight text-text-primary md:text-2xl">
                    Есть ли сайт?
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <OptionButton
                      label="Да"
                      selected={answers.hasWebsite === "yes"}
                      onClick={() => handleYesNo("hasWebsite", "yes")}
                    />
                    <OptionButton
                      label="Нет"
                      selected={answers.hasWebsite === "no"}
                      onClick={() => handleYesNo("hasWebsite", "no")}
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step-3" {...v2StepTransition} className="space-y-5">
                  <h3 className="text-xl font-medium tracking-tight text-text-primary md:text-2xl">
                    Есть ли Telegram?
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <OptionButton
                      label="Да"
                      selected={answers.hasTelegram === "yes"}
                      onClick={() => handleYesNo("hasTelegram", "yes")}
                    />
                    <OptionButton
                      label="Нет"
                      selected={answers.hasTelegram === "no"}
                      onClick={() => handleYesNo("hasTelegram", "no")}
                    />
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="step-4" {...v2StepTransition} className="space-y-5">
                  <h3 className="text-xl font-medium tracking-tight text-text-primary md:text-2xl">
                    Как с вами связаться?
                  </h3>
                  <div className="space-y-2.5">
                    <label
                      htmlFor="contact-telegram"
                      className="text-sm font-medium text-text-muted"
                    >
                      Telegram
                    </label>
                    <Input
                      id="contact-telegram"
                      type="text"
                      placeholder="@username"
                      value={answers.contactTelegram}
                      onChange={(event) =>
                        setAnswers((prev) => ({
                          ...prev,
                          contactTelegram: event.target.value,
                        }))
                      }
                      className="h-14 rounded-[16px] border-black/[0.08] bg-surface-light text-base text-text-primary placeholder:text-[#999999] focus-visible:border-accent/40 focus-visible:ring-accent/25"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/[0.06] pt-8">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 0}
              className={cn(
                "text-sm font-medium transition-colors",
                step === 0
                  ? "cursor-not-allowed text-[#BBBBBB]"
                  : "text-text-muted hover:text-text-primary"
              )}
            >
              Назад
            </button>

            {step === 4 ? (
              <Button
                type="button"
                variant="default"
                size="lg"
                disabled={!canSubmit || isSubmitting}
                onClick={handleSubmit}
                className="h-16 min-w-[280px] rounded-[16px] px-10 text-base font-medium shadow-lime"
              >
                {isSubmitting ? "Отправка…" : "Получить персональный план"}
              </Button>
            ) : (
              <p className="text-xs text-text-muted md:text-sm">
                Диагностика бесплатна и занимает менее двух минут.
              </p>
            )}
          </div>

          {step === 4 && submitError && (
            <p className="mt-4 text-center text-sm text-red-600">{submitError}</p>
          )}

          {step === 4 && !submitError && (
            <p className="mt-4 text-center text-xs text-text-muted md:text-sm">
              Диагностика бесплатна и занимает менее двух минут.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
