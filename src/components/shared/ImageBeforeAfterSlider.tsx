"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SlideImage {
  src: string;
  width: number;
  height: number;
}

interface ImageBeforeAfterSliderProps {
  before: SlideImage;
  after: SlideImage;
  className?: string;
}

export function ImageBeforeAfterSlider({
  before,
  after,
  className,
}: ImageBeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setPosition(percentage);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const imageClass =
    "absolute inset-0 m-auto block h-full w-full object-contain object-center";

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative mx-auto w-full max-w-[300px] cursor-col-resize select-none overflow-hidden rounded-[20px] border border-accent/15 bg-white shadow-card",
        className
      )}
      style={{ aspectRatio: `${after.width} / ${after.height}` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <Image
        src={after.src}
        alt="После редизайна"
        width={after.width}
        height={after.height}
        className={imageClass}
        sizes="(max-width: 768px) 80vw, 300px"
        priority
      />

      <div
        className="absolute inset-0 overflow-hidden bg-white"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt="До редизайна"
          width={before.width}
          height={before.height}
          className={imageClass}
          sizes="(max-width: 768px) 80vw, 300px"
          priority
        />
      </div>

      <div
        className="absolute bottom-0 top-0 z-10 w-0.5 bg-white shadow-lg"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-card"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M5 4L2 8L5 12M11 4L14 8L11 12"
              stroke="#111111"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 rounded-full bg-black/80 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
        До
      </div>
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 rounded-full bg-accent/90 px-2 py-0.5 text-[10px] font-medium text-black backdrop-blur-sm">
        После
      </div>
    </div>
  );
}
