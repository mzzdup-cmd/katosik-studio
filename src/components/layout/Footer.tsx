import Link from "next/link";
import { EMAIL, OWNER_INN, OWNER_NAME, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/site";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

export function Footer() {
  return (
    <footer id={PUBLIC_SECTIONS.contacts} className="scroll-mt-20 border-t border-white/[0.08] bg-[#090909] md:scroll-mt-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-10 md:py-16">
        <div>
          <p className="text-sm font-semibold text-white">katosik <span className="text-accent">studio</span></p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#999999]">Студия цифровой упаковки для офлайн-бизнеса.</p>
        </div>
        <div className="text-sm leading-7 text-[#C8C8C8]">
          <p className="text-xs font-medium uppercase tracking-wider text-[#777777]">Исполнитель</p>
          <p className="mt-2 text-white">{OWNER_NAME}</p>
          <p>Плательщик НПД / самозанятая</p>
          <p>ИНН {OWNER_INN}</p>
        </div>
        <div className="flex flex-col items-start gap-2 text-sm">
          <a className="text-[#C8C8C8] hover:text-accent" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Telegram: {TELEGRAM_HANDLE}</a>
          <a className="text-[#C8C8C8] hover:text-accent" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link className="mt-3 text-[#C8C8C8] hover:text-accent" href="/offer">Публичная оферта</Link>
          <Link className="text-[#C8C8C8] hover:text-accent" href="/privacy">Политика конфиденциальности</Link>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-white/[0.08] px-6 py-6 text-xs text-[#777777] md:px-10">© {new Date().getFullYear()} KATOSIK STUDIO</div>
    </footer>
  );
}
