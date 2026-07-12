"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { clientPackageSections } from "@/data/clientPackage";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ClientPackageGallery() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(clientPackageSections[0].id);

  const activeSection = clientPackageSections.find((section) => section.id === activeId)!;
  const activeCopy = t.clientPackage.sections[activeId];

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <FadeIn>
          <SectionHeading
            title={t.clientPackage.title}
            subtitle={t.clientPackage.subtitle}
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2 md:gap-3">
            {clientPackageSections.map((section) => {
              const copy = t.clientPackage.sections[section.id];
              const isActive = section.id === activeId;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveId(section.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-colors md:px-5 md:py-2.5",
                    isActive
                      ? "border-accent bg-accent text-black shadow-lime"
                      : "border-accent/15 bg-white text-ink/60 hover:border-accent/30 hover:text-ink"
                  )}
                >
                  <span className="mr-1.5">{copy.emoji}</span>
                  {copy.title}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-6 rounded-[20px] border border-accent/15 bg-white p-6 shadow-lime md:p-8">
            <h3 className="text-lg font-medium text-ink">{activeCopy.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/50">
              {activeCopy.description}
            </p>
          </div>
        </FadeIn>

        <div className="mt-8 space-y-6">
          {activeSection.images.map((src, index) => (
            <FadeIn key={`${activeId}-${src}`} delay={0.05 * index}>
              <div className="overflow-hidden rounded-[20px] border border-accent/10 bg-white shadow-card">
                <Image
                  src={src}
                  alt={activeCopy.pageAlt(index + 1)}
                  width={1200}
                  height={1700}
                  className="h-auto w-full"
                  sizes="(max-width: 768px) 100vw, 960px"
                  priority={index === 0}
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
