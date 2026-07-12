"use client";

import { useState } from "react";
import {
  EMAIL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  WECHAT_ID,
} from "@/lib/site";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <footer className="border-t border-accent/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm font-medium tracking-tight text-ink">
          katosik <span className="text-accent">studio</span>
        </p>

        <div className="flex flex-wrap gap-8 sm:gap-10">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-ink/35">
              {t.footer.telegram}
            </p>
            <p className="mt-0.5 text-sm text-ink transition-colors group-hover:text-accent">
              {TELEGRAM_HANDLE}
            </p>
          </a>

          <button type="button" onClick={copyWechat} className="group text-left">
            <p className="text-xs font-medium uppercase tracking-wider text-ink/35">
              {t.footer.wechat}
            </p>
            <p className="mt-0.5 text-sm text-ink transition-colors group-hover:text-accent">
              {copied ? t.cta.copiedWechat : WECHAT_ID}
            </p>
          </button>

          <a href={`mailto:${EMAIL}`} className="group">
            <p className="text-xs font-medium uppercase tracking-wider text-ink/35">
              {t.footer.email}
            </p>
            <p className="mt-0.5 text-sm text-ink transition-colors group-hover:text-accent">
              {EMAIL}
            </p>
          </a>
        </div>

        <p className="text-xs text-ink/35">
          © {new Date().getFullYear()} katosik studio
        </p>
      </div>
    </footer>
  );
}
