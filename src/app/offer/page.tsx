import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { offerAppendices, offerSections, offerTerms } from "@/data/offer";
import { EMAIL, OWNER_INN, OWNER_NAME, SITE_URL, TELEGRAM_HANDLE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Публичная оферта — KATOSIK STUDIO",
  description: "Публичная оферта KATOSIK STUDIO на оказание информационно-консультационных услуг, услуг по цифровому оформлению бизнеса и разработке лендингов.",
  alternates: { canonical: "/offer" },
  openGraph: { title: "Публичная оферта — KATOSIK STUDIO", url: `${SITE_URL}/offer`, type: "article" },
};

export default function OfferPage() {
  const allSections = [...offerSections, ...offerAppendices];
  return (
    <LegalPageShell eyebrow="KATOSIK STUDIO" title="Публичная оферта" revision="25 августа 2026 года">
      <div className="space-y-5 text-[15px] leading-7 text-[#333] md:text-base">
        <p className="text-lg font-medium leading-relaxed text-[#111]">На оказание информационно-консультационных услуг, услуг по цифровому оформлению бизнеса и разработке лендингов</p>
        <p>г. Оренбург</p>
        <p>Настоящий документ адресован неопределённому кругу физических и юридических лиц и регулирует условия приобретения KATOSIK AI — «Цифровая упаковка бизнеса», услуг по цифровому оформлению бизнеса и разработке лендингов. Акцепт оферты осуществляется оплатой соответствующего заказа.</p>
        <div className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2"><div><p className="text-xs uppercase tracking-wider text-[#777]">Исполнитель</p><p className="mt-2 font-medium text-[#111]">{OWNER_NAME}</p><p>Плательщик НПД (самозанятая)</p><p>ИНН {OWNER_INN}</p></div><div><p className="text-xs uppercase tracking-wider text-[#777]">Контакты</p><p className="mt-2">{EMAIL}</p><p>Telegram: {TELEGRAM_HANDLE}</p><p>{SITE_URL}/</p></div></div>
      </div>

      <nav className="mt-12 rounded-2xl border border-black/10 bg-white p-6" aria-label="Оглавление"><h2 className="text-lg font-medium">Оглавление</h2><ol className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">{allSections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="text-[#555] underline-offset-4 hover:underline">{section.title}</a></li>)}</ol></nav>

      <article className="mt-14 space-y-14">
        {allSections.map((section) => <section key={section.id} id={section.id} className="scroll-mt-8"><h2 className="text-2xl font-medium tracking-tight text-[#111] md:text-3xl">{section.title}</h2>{section.id === "terms" && <div className="mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white">{offerTerms.map(([term, meaning]) => <div key={term} className="grid gap-2 border-b border-black/10 p-5 last:border-0 sm:grid-cols-[180px_1fr]"><dt className="font-medium text-[#111]">{term}</dt><dd className="text-[15px] leading-7 text-[#444]">{meaning}</dd></div>)}</div>}<div className="mt-6 space-y-4">{section.paragraphs.map((paragraph, index) => <p key={index} className="text-[15px] leading-7 text-[#333] md:text-base">{paragraph}</p>)}</div></section>)}
      </article>
    </LegalPageShell>
  );
}
