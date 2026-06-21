import { cn } from "@/lib/utils";

export type CardVariant =
  | "cluttered"
  | "cheap"
  | "text-heavy"
  | "minimal"
  | "premium"
  | "clean";

interface CardMockupProps {
  variant: CardVariant;
  productName?: string;
  accentColor?: string;
  className?: string;
}

export function CardMockup({
  variant,
  productName = "Товар",
  accentColor = "#E8B4B8",
  className,
}: CardMockupProps) {
  if (variant === "cluttered" || variant === "cheap" || variant === "text-heavy") {
    return (
      <BeforeCard
        variant={variant}
        productName={productName}
        className={className}
      />
    );
  }

  return (
    <AfterCard
      variant={variant}
      productName={productName}
      accentColor={accentColor}
      className={className}
    />
  );
}

function BeforeCard({
  variant,
  productName,
  className,
}: {
  variant: "cluttered" | "cheap" | "text-heavy";
  productName: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border border-black/5",
        variant === "cheap" ? "bg-[#FFF8E7]" : "bg-white",
        className
      )}
    >
      {/* Header badges */}
      <div className="absolute left-2 right-2 top-2 flex flex-wrap gap-1">
        <span className="rounded bg-[#FF3333] px-1.5 py-0.5 text-[7px] font-bold text-white">
          HOT SALE
        </span>
        <span className="rounded bg-[#FFD700] px-1.5 py-0.5 text-[7px] font-bold text-black">
          -50%
        </span>
        <span className="rounded bg-[#00CC00] px-1.5 py-0.5 text-[7px] font-bold text-white">
          NEW
        </span>
        {variant === "cluttered" && (
          <>
            <span className="rounded bg-[#FF6600] px-1.5 py-0.5 text-[7px] font-bold text-white">
              TOP
            </span>
            <span className="rounded bg-[#9900FF] px-1.5 py-0.5 text-[7px] font-bold text-white">
              BEST
            </span>
          </>
        )}
      </div>

      {/* Product placeholder */}
      <div className="flex h-[45%] items-center justify-center p-4 pt-10">
        <div
          className={cn(
            "h-full w-3/5 rounded-xl",
            variant === "cheap" ? "bg-gray-200" : "bg-gray-100"
          )}
        />
        {variant === "cluttered" && (
          <div className="absolute right-4 top-1/3 h-12 w-12 rounded-lg bg-gray-200 opacity-60" />
        )}
      </div>

      {/* Text blocks */}
      <div className="space-y-1.5 px-3 pb-3">
        <p className="text-[9px] font-bold leading-tight text-black">
          {productName.toUpperCase()} PREMIUM QUALITY BEST PRICE!!!
        </p>
        {variant === "text-heavy" && (
          <p className="text-[6px] leading-tight text-gray-600">
            High quality material super durable long lasting waterproof anti-slip
            easy to use perfect for home office kitchen bathroom outdoor indoor
            multi-purpose professional grade certified tested approved
          </p>
        )}
        {variant === "cluttered" && (
          <>
            <p className="text-[6px] text-gray-500">
              ✓ Feature 1 ✓ Feature 2 ✓ Feature 3 ✓ Feature 4
            </p>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 flex-1 rounded bg-gray-100" />
              ))}
            </div>
          </>
        )}
        <div className="flex items-center gap-1">
          <span className="text-[8px] text-gray-400 line-through">2999₽</span>
          <span className="text-[11px] font-bold text-[#FF3333]">999₽</span>
        </div>
      </div>

      {/* Noise overlay for cheap feel */}
      {variant === "cheap" && (
        <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,#000_0,#000_1px,transparent_0,transparent_50%)] bg-[length:4px_4px]" />
      )}
    </div>
  );
}

function AfterCard({
  variant,
  productName,
  accentColor,
  className,
}: {
  variant: "minimal" | "premium" | "clean";
  productName: string;
  accentColor: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-white shadow-card",
        className
      )}
    >
      {/* Subtle accent bar */}
      <div
        className="absolute left-0 right-0 top-0 h-1"
        style={{ backgroundColor: accentColor }}
      />

      {/* Clean product area */}
      <div
        className={cn(
          "flex h-[55%] items-center justify-center",
          variant === "premium" ? "bg-cream" : "bg-white"
        )}
      >
        <div
          className="h-[70%] w-[50%] rounded-2xl shadow-soft"
          style={{ backgroundColor: `${accentColor}40` }}
        />
      </div>

      {/* Benefit text */}
      <div className="space-y-3 px-5 pb-5 pt-2">
        <p className="text-[10px] font-medium tracking-wide text-ink/40 uppercase">
          {productName}
        </p>
        <p className="text-[13px] font-medium leading-snug tracking-tight text-ink">
          {variant === "minimal"
            ? "Одно преимущество — один слайд"
            : variant === "premium"
              ? "Премиальный визуал, который продаёт"
              : "Понятные преимущества без шума"}
        </p>
        <div className="flex items-center gap-2">
          <div
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-[9px] text-ink/50">Доверие к бренду</span>
        </div>
      </div>
    </div>
  );
}
