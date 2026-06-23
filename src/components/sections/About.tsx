"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/FadeIn";
import { useLanguage } from "@/i18n/LanguageProvider";

const ABOUT_PHOTO = {
  src: "/about/photo.png",
  width: 768,
  height: 1024,
  displayWidth: 148,
};

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <h2 className="text-3xl font-medium tracking-tight text-ink md:text-4xl">
            {t.about.title}
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">
          <FadeIn delay={0.08}>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
              <div
                className="relative mx-auto shrink-0 overflow-hidden rounded-2xl sm:mx-0"
                style={{
                  width: ABOUT_PHOTO.displayWidth,
                  height: Math.round(
                    (ABOUT_PHOTO.displayWidth * ABOUT_PHOTO.height) /
                      ABOUT_PHOTO.width
                  ),
                }}
              >
                <Image
                  src={ABOUT_PHOTO.src}
                  alt={t.about.photoAlt}
                  fill
                  quality={75}
                  className="object-cover object-center"
                  sizes="148px"
                />
              </div>

              <div className="space-y-5 text-sm leading-relaxed text-ink/60 md:text-base md:leading-relaxed">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {t.about.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-ink/[0.06] bg-cream/50 px-5 py-5 md:px-6 md:py-6"
                >
                  <p className="text-sm font-medium leading-snug text-ink md:text-[15px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
