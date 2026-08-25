"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUDIT_CTA_HREF, PUBLIC_NAV } from "@/config/public-nav";
import { cn } from "@/lib/utils";

const NAV_SECTION_MAP = Object.fromEntries(
  PUBLIC_NAV.filter((item) => item.href.includes("#")).map((item) => [
    item.href.split("#")[1],
    item.href,
  ])
);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("/");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 120) setActiveHref("/");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = Object.keys(NAV_SECTION_MAP)
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && window.scrollY >= 120) {
          setActiveHref(NAV_SECTION_MAP[visible.target.id]);
        }
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: [0, 0.2, 0.45] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={cn(
          "katosik-public fixed inset-x-0 top-0 z-50 bg-[#090909]/95 text-white backdrop-blur transition-colors",
          scrolled ? "border-b border-[#333333]" : "border-b border-[#222222]"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:h-[4.75rem] md:px-10">
          <Link href="/" className="shrink-0 text-[15px] font-semibold tracking-tight">
            katosik <span className="text-accent">studio</span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {PUBLIC_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm text-white transition-colors hover:text-accent",
                  activeHref === item.href && "font-semibold text-accent"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Button size="sm" className="hidden h-10 rounded-[14px] px-4 text-[13px] sm:inline-flex" asChild>
              <a href={AUDIT_CTA_HREF}>Получить аудит</a>
            </Button>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#333333] xl:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="katosik-public fixed inset-0 z-40 bg-[#090909] px-6 pb-10 pt-24 xl:hidden"
          >
            <nav className="flex flex-col gap-5">
              {PUBLIC_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-2xl font-medium text-white",
                    activeHref === item.href && "text-accent"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button size="lg" className="mt-10 w-full rounded-[14px]" asChild>
              <a href={AUDIT_CTA_HREF} onClick={() => setMobileOpen(false)}>
                Получить аудит
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
