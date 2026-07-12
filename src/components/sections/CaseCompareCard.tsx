"use client";

import Image from "next/image";
import { FadeIn } from "@/components/shared/FadeIn";
import type {
  BeforeAfterCase,
  BeforeAfterImage,
} from "@/data/beforeAfterCases";
import { useLanguage } from "@/i18n/LanguageProvider";

interface CaseCompareCardProps {
  caseItem: BeforeAfterCase;
  index: number;
}

function CaseImage({ image, alt }: { image: BeforeAfterImage; alt: string }) {
  const isRasterFallback =
    image.src.endsWith(".bmp") || image.src.endsWith(".webp");

  if (isRasterFallback) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        className="block h-auto w-full rounded-xl"
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      className="block h-auto w-full rounded-xl"
      sizes="(max-width: 768px) 46vw, 260px"
    />
  );
}

export function CaseCompareCard({ caseItem, index }: CaseCompareCardProps) {
  const { t } = useLanguage();
  const copy = t.beforeAfter.cases[caseItem.id];
  if (!copy) return null;

  return (
    <FadeIn delay={index * 0.06}>
      <article className="flex h-full flex-col rounded-[20px] border border-accent/10 bg-white p-3 transition-all duration-300 hover:border-accent/25 hover:shadow-soft md:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 text-[8px] font-medium tracking-[0.14em] text-accent">
            {copy.category}
          </span>
          <h3 className="text-[13px] font-medium tracking-tight text-ink">
            {copy.title}
          </h3>
        </div>

        <div className="mt-2.5 grid grid-cols-2 items-start gap-1.5">
          <div>
            <p className="mb-1 text-[8px] font-medium uppercase tracking-[0.16em] text-ink/30">
              {t.beforeAfter.before}
            </p>
            <CaseImage
              image={caseItem.before}
              alt={t.beforeAfter.beforeAlt(copy.title)}
            />
          </div>
          <div>
            <p className="mb-1 text-[8px] font-medium uppercase tracking-[0.16em] text-ink/30">
              {t.beforeAfter.after}
            </p>
            <CaseImage
              image={caseItem.after}
              alt={t.beforeAfter.afterAlt(copy.title)}
            />
          </div>
        </div>

        <div className="mt-2.5 border-t border-ink/5 pt-2.5">
          <p className="text-[8px] font-medium uppercase tracking-[0.14em] text-ink/30">
            {t.beforeAfter.changed}
          </p>

          <ul className="mt-1.5 space-y-0.5">
            {copy.negatives.map((item) => (
              <li
                key={item}
                className="flex items-start gap-1.5 text-[10px] leading-snug text-ink/40"
              >
                <span className="mt-px shrink-0 text-ink/25">—</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="my-1 flex justify-center">
            <span className="text-[9px] text-ink/20">↓</span>
          </div>

          <ul className="space-y-0.5">
            {copy.positives.map((item) => (
              <li
                key={item}
                className="flex items-start gap-1.5 text-[10px] leading-snug text-ink/75"
              >
                <span className="mt-px shrink-0 text-accent">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </FadeIn>
  );
}
