"use client";

import { FadeIn } from "@/components/shared/FadeIn";
import { WeChatCopyButton } from "@/components/shared/WeChatCopyButton";
import { Button } from "@/components/ui/button";
import { EMAIL, TELEGRAM_URL } from "@/lib/site";
import { useLanguage } from "@/i18n/LanguageProvider";

export function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <FadeIn>
          <h2 className="text-3xl font-medium tracking-tight text-ink md:text-5xl md:leading-[1.1]">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/45 md:mt-6 md:text-lg">
            {t.cta.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-10 flex flex-col items-center gap-3 md:mt-12">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="accent" size="lg" asChild>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.cta.telegram}
                </a>
              </Button>
              <WeChatCopyButton variant="outline" size="lg" />
              <Button variant="outline" size="lg" asChild>
                <a href={`mailto:${EMAIL}`}>{t.cta.email}</a>
              </Button>
            </div>
            <p className="mt-5 text-xs text-ink/35 md:text-sm">{t.cta.note}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
