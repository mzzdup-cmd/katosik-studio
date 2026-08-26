"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";

const demoBase = "/demo/lesnaya-tochka";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-black/10 bg-[#f7f7f7] shadow-[0_28px_80px_-34px_rgba(0,0,0,.45)]">
      <div className="flex items-center gap-2 border-b border-black/10 bg-white px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff786c]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffd36c]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#79ce88]" />
        <span className="ml-3 truncate rounded-full bg-[#f0f0f0] px-3 py-1 text-[9px] text-[#777]">
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

function ConceptImage({
  src,
  alt,
  compact = false,
}: {
  src: string;
  alt: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#050505] shadow-[0_28px_80px_-34px_rgba(0,0,0,.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${compact ? "mx-auto max-w-3xl" : ""}`}
        aria-label={`Открыть изображение крупнее: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-contain transition duration-500 group-hover:scale-[1.01]"
        />
        <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm">
          Увеличить
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-3 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Увеличенное изображение: ${alt}`}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Закрыть изображение"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative h-[88vh] w-full max-w-[1500px]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

export function YandexMockup({ compact = false }: { compact?: boolean }) {
  return (
    <ConceptImage
      src="/showcase/lesnaya-yandex.png"
      alt="Демонстрационный концепт карточки турбазы Лесная точка на Яндекс Картах"
      compact={compact}
    />
  );
}

export function TwoGisMockup({ compact = false }: { compact?: boolean }) {
  return (
    <ConceptImage
      src="/showcase/lesnaya-2gis.png"
      alt="Демонстрационный концепт карточки турбазы Лесная точка в 2ГИС"
      compact={compact}
    />
  );
}

export function ChannelMockup({ compact = false }: { compact?: boolean }) {
  return (
    <ConceptImage
      src="/showcase/lesnaya-telegram.png"
      alt="Демонстрационный концепт Telegram-канала турбазы Лесная точка"
      compact={compact}
    />
  );
}

export function LandingMockup({ compact = false }: { compact?: boolean }) {
  return (
    <Frame label="lesnaya-tochka · демонстрационный лендинг">
      <div className="relative overflow-hidden bg-[#f4f0e8]">
        <div className={`relative ${compact ? "h-52" : "h-72 md:h-96"}`}>
          <Image
            src={`${demoBase}/hero.jpg`}
            alt="Превью демонстрационного лендинга Лесная точка"
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#13261d]/90 via-[#13261d]/55 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-[72%] flex-col justify-center p-5 text-white md:p-8">
            <span className="text-[8px] tracking-wider md:text-[10px]">ДЕМО-КОНЦЕПТ</span>
            <p className="mt-2 font-serif text-xl leading-tight md:text-4xl">
              Отдых в сосновом лесу без лишней суеты
            </p>
            <span className="mt-4 w-fit rounded-full bg-[#d6dfc4] px-3 py-2 text-[8px] font-semibold text-[#183126] md:text-[10px]">
              Уточнить даты
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3 md:p-4">
          {["cabin-two.jpg", "cabin-family.jpg", "cabin-large.jpg"].map(
            (image, index) => (
              <div key={image}>
                <div className="relative h-16 overflow-hidden rounded-lg md:h-24">
                  <Image
                    src={`${demoBase}/${image}`}
                    alt=""
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-1 text-[8px] font-semibold text-[#183126] md:text-[10px]">
                  {["Для двоих", "Семейный", "Большой дом"][index]}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </Frame>
  );
}

export function MockupLink() {
  return (
    <a
      href="/demo/lesnaya-tochka"
      className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary underline decoration-accent decoration-2 underline-offset-4"
    >
      Открыть демо-лендинг <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}
