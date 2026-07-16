import { EMAIL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/site";
import { PUBLIC_SECTIONS } from "@/config/public-nav";

export function Footer() {
  return (
    <footer
      id={PUBLIC_SECTIONS.contacts}
      data-header-theme="dark"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#090909] md:scroll-mt-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10 md:py-14">
        <p className="text-sm font-medium tracking-tight text-[#FFFFFF]">
          katosik <span className="text-accent">studio</span>
        </p>

        <div className="flex flex-wrap gap-10">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-[#999999]">
              Telegram
            </p>
            <p className="mt-1 text-sm text-[#C8C8C8] transition-colors group-hover:text-accent">
              {TELEGRAM_HANDLE}
            </p>
          </a>

          <a href={`mailto:${EMAIL}`} className="group">
            <p className="text-xs font-medium uppercase tracking-wider text-[#999999]">
              Email
            </p>
            <p className="mt-1 text-sm text-[#C8C8C8] transition-colors group-hover:text-accent">
              {EMAIL}
            </p>
          </a>
        </div>

        <p className="text-xs text-[#999999]">
          © {new Date().getFullYear()} katosik studio
        </p>
      </div>
    </footer>
  );
}
