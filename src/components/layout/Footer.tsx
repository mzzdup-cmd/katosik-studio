import { TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center md:px-10">
        <p className="text-sm font-medium tracking-tight text-ink">
          katosik studio
        </p>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-ink/35">
            Telegram
          </p>
          <p className="mt-0.5 text-sm text-ink transition-colors group-hover:text-accent">
            {TELEGRAM_HANDLE}
          </p>
        </a>

        <p className="text-xs text-ink/35">
          © {new Date().getFullYear()} katosik studio
        </p>
      </div>
    </footer>
  );
}
