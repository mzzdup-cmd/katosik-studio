"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TELEGRAM_URL } from "@/lib/site";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Header() {
  const { t, locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: t.header.cases, href: "/#cases" },
    { label: t.header.approach, href: "/#approach" },
    { label: t.header.pricing, href: "/#pricing" },
    { label: t.header.reviews, href: "/#reviews" },
    { label: t.header.clientPackage, href: "/client-package" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream/90 backdrop-blur-xl border-b border-accent/15"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <a href="/" className="text-sm font-medium tracking-tight text-ink">
          katosik <span className="text-accent">studio</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink/50 transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full border border-accent/25 px-3 py-1.5 text-xs font-medium text-ink/60 transition-colors hover:border-accent hover:text-accent"
            aria-label={locale === "ru" ? "Switch to Chinese" : "Переключить на русский"}
          >
            {locale === "ru" ? t.header.switchToZh : t.header.switchToRu}
          </button>
          <Button variant="outline" size="sm" className="hidden sm:inline-flex" asChild>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              {t.header.telegram}
            </a>
          </Button>
          <Button variant="accent" size="sm" asChild>
            <a href="#contact">{t.header.cta}</a>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
