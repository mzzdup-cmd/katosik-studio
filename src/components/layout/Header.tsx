"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PUBLIC_NAV, PUBLIC_SECTIONS, QUIZ_CTA_HREF } from "@/config/public-nav";
import { V2_DURATION } from "@/components/sections/v2/motion";

const NAV_SECTION_MAP: Record<string, string> = {
  [PUBLIC_SECTIONS.directions]: "/#directions",
  [PUBLIC_SECTIONS.about]: "/#about",
  [PUBLIC_SECTIONS.contacts]: "/#contacts",
};

function OsComingSoonModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: V2_DURATION }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#090909] px-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: V2_DURATION }}
        className="v2-card w-full max-w-md p-8 text-center md:p-10"
        style={{ boxShadow: "var(--shadow-panel)" }}
        onClick={(event) => event.stopPropagation()}
      >
        <p className="text-lg font-medium leading-relaxed text-text-primary md:text-xl">
          KATOSIK OS находится в разработке.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#505050] md:text-base">
          Совсем скоро здесь появится личный кабинет клиента.
        </p>
        <Button
          type="button"
          variant="default"
          size="lg"
          className="mt-8 w-full rounded-[14px]"
          onClick={onClose}
        >
          Понятно
        </Button>
      </motion.div>
    </motion.div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [osModalOpen, setOsModalOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("/");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 120) {
        setActiveHref("/");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const navSections = Object.keys(NAV_SECTION_MAP)
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topSection = visible[0];
        if (!topSection) return;

        const href = NAV_SECTION_MAP[topSection.target.id];
        if (href && window.scrollY >= 120) {
          setActiveHref(href);
        }
      },
      {
        rootMargin: "-80px 0px -55% 0px",
        threshold: [0, 0.2, 0.45],
      }
    );

    navSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-[#090909] text-[#FFFFFF] transition-all duration-500",
          scrolled ? "border-b border-[#333333]" : "border-b border-[#222222]"
        )}
      >
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 md:h-[4.75rem] md:px-10">
          <Link
            href="/"
            className="text-[15px] font-semibold tracking-tight text-[#FFFFFF]"
          >
            katosik <span className="text-accent">studio</span>
          </Link>

          <nav className="hidden items-center justify-center gap-9 lg:flex">
            {PUBLIC_NAV.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-[15px] text-[#FFFFFF] transition-colors hover:text-accent",
                    isActive && "font-semibold text-accent"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="col-start-3 flex items-center justify-end gap-2.5">
            <div className="hidden items-center gap-2.5 sm:flex">
              <Button
                variant="default"
                size="sm"
                className="h-10 rounded-[14px] px-4 text-[13px] font-medium"
                asChild
              >
                <a href={QUIZ_CTA_HREF}>Получить план развития</a>
              </Button>
              <Button
                variant="outlineDark"
                size="sm"
                className="h-10 rounded-[14px] px-4 text-[13px] font-medium"
                onClick={() => setOsModalOpen(true)}
              >
                Войти
              </Button>
            </div>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#333333] text-[#FFFFFF] lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#090909] lg:hidden">
          <div className="flex h-full flex-col px-6 pt-24 pb-10">
            <nav className="flex flex-col gap-6">
              {PUBLIC_NAV.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-2xl font-medium text-[#FFFFFF]",
                      isActive && "text-accent"
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <Button variant="default" size="lg" className="rounded-[14px]" asChild>
                <a href={QUIZ_CTA_HREF} onClick={() => setMobileOpen(false)}>
                  Получить план развития
                </a>
              </Button>
              <Button
                variant="outlineDark"
                size="lg"
                className="rounded-[14px]"
                onClick={() => {
                  setMobileOpen(false);
                  setOsModalOpen(true);
                }}
              >
                Войти
              </Button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {osModalOpen && (
          <OsComingSoonModal onClose={() => setOsModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
