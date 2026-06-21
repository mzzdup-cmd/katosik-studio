import { FadeIn } from "@/components/shared/FadeIn";
import { CaseCompareCard } from "@/components/sections/CaseCompareCard";
import { beforeAfterCases } from "@/data/beforeAfterCases";

export function BeforeAfterShowcase() {
  return (
    <section id="before-after" className="bg-white py-14 md:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Покупатель принимает решение за секунды
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/45 md:mt-4 md:text-base">
              Показываю на реальных проектах, как меняется восприятие товара
              после редизайна карточек.
            </p>
          </div>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-4">
          {beforeAfterCases.map((caseItem, index) => (
            <CaseCompareCard
              key={caseItem.id}
              caseItem={caseItem}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
