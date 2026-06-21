import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { TELEGRAM_URL } from "@/lib/site";

export function FinalCTA() {
  return (
    <section id="contact" className="bg-cream py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <FadeIn>
          <h2 className="text-3xl font-medium tracking-tight text-ink md:text-5xl md:leading-[1.1]">
            Обсудим ваш проект?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/45 md:mt-6 md:text-lg">
            Покажите товар и получите предложение по дизайну карточек.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="mt-10 md:mt-12">
            <Button variant="accent" size="lg" asChild>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Написать в Telegram
              </a>
            </Button>
            <p className="mt-5 text-xs text-ink/35 md:text-sm">
              Отвечаю лично в течение дня.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
