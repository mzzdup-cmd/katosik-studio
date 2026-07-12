"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CardMockup, type CardVariant } from "./CardMockup";

interface BeforeAfterSliderProps {
  beforeVariant: CardVariant;
  afterVariant: CardVariant;
  productName: string;
  accentColor?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeVariant,
  afterVariant,
  productName,
  accentColor = "#E8B4B8",
  className,
}: BeforeAfterSliderProps) {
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

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[4/5] w-full cursor-col-resize select-none overflow-hidden rounded-[20px] border border-accent/15 bg-white shadow-card",
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* After (full width, underneath) */}
      <div className="absolute inset-0 p-6">
        <CardMockup
          variant={afterVariant}
          productName={productName}
          accentColor={accentColor}
          className="h-full"
        />
      </div>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden p-6"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <CardMockup
          variant={beforeVariant}
          productName={productName}
          className="h-full"
        />
      </div>

      {/* Slider line */}
      <div
        className="absolute bottom-0 top-0 z-10 w-0.5 bg-white shadow-lg"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-card"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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

      {/* Labels */}
      <div className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-full bg-black/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        До
      </div>
      <div className="pointer-events-none absolute bottom-4 right-4 z-20 rounded-full bg-accent/90 px-3 py-1 text-xs font-medium text-black backdrop-blur-sm">
        После
      </div>
    </div>
  );
}
