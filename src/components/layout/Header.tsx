"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TELEGRAM_URL } from "@/lib/site";

const navItems = [
  { label: "Кейсы", href: "#cases" },
  { label: "Подход", href: "#approach" },
  { label: "Форматы", href: "#pricing" },
  { label: "Отзывы", href: "#reviews" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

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
          ? "bg-cream/80 backdrop-blur-xl border-b border-ink/5"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <a href="#" className="text-sm font-medium tracking-tight text-ink">
          katosik studio
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink/50 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              Связаться в Telegram
            </a>
          </Button>
          <Button variant="accent" size="sm" asChild>
            <a href="#contact">Тестовый дизайн</a>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
