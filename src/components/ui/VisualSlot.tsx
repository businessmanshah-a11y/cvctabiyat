import { ArrowUpLeft } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const SLOT_BASE_MAP: Record<string, { base: string; w: number; h: number }> = {
  "home-hero-main": { base: "/images/home-hero-main", w: 1280, h: 1280 },
  "value-add-hub-space": { base: "/images/value-add-hub-space", w: 1600, h: 900 },
  "portfolio-radyab-yar": { base: "/images/portfolio-radyab-yar", w: 1600, h: 900 },
  "portfolio-radyab-yar-detail": { base: "/images/portfolio-radyab-yar", w: 1600, h: 900 },
  "portfolio-anbar-pulse": { base: "/images/portfolio-anbar-pulse", w: 1280, h: 720 },
  "portfolio-anbar-pulse-detail": { base: "/images/portfolio-anbar-pulse", w: 1280, h: 720 },
  "portfolio-sefaresh-net": { base: "/images/portfolio-sefaresh-net", w: 1600, h: 900 },
  "portfolio-sefaresh-net-detail": { base: "/images/portfolio-sefaresh-net", w: 1600, h: 900 },
  "team-innovation-lead": { base: "/images/team-innovation-lead", w: 1200, h: 1200 },
  "team-investment-lead": { base: "/images/team-investment-lead", w: 1200, h: 1200 },
  "team-ecosystem-lead": { base: "/images/team-ecosystem-lead", w: 1200, h: 1200 },
  "insight-cvc-supply": { base: "/images/insight-cvc-supply", w: 1280, h: 720 },
  "insight-pilot-call": { base: "/images/insight-pilot-call", w: 1280, h: 720 },
  "insight-pitch-deck": { base: "/images/insight-pitch-deck", w: 1600, h: 900 },
  "contact-hq-map": { base: "/images/contact-hq-map", w: 1600, h: 900 },
  "thesis-foodtech": { base: "/images/thesis-foodtech", w: 1280, h: 720 },
  "thesis-logistics": { base: "/images/thesis-logistics", w: 1280, h: 720 },
  "thesis-ai": { base: "/images/thesis-ai", w: 1600, h: 900 },
  "thesis-retail": { base: "/images/thesis-retail", w: 1600, h: 900 },
  "value-pilot": { base: "/images/value-pilot", w: 1600, h: 900 },
  "value-scale": { base: "/images/value-scale", w: 1280, h: 720 },
  "cta-bg-botanical": { base: "/images/cta-bg-botanical", w: 1600, h: 900 },
  "challenge-inventory": { base: "/images/challenge-inventory", w: 1600, h: 900 },
  "challenge-fleet": { base: "/images/challenge-fleet", w: 1280, h: 720 },
  "challenge-loyalty": { base: "/images/challenge-loyalty", w: 1600, h: 900 },
  "process-journey": { base: "/images/process-journey", w: 1280, h: 720 },
  "challenge-cold-chain": { base: "/images/challenge-cold-chain", w: 1600, h: 900 },
  "studio-co-creation": { base: "/images/studio-co-creation", w: 1600, h: 900 },
  "studio-foodtech-lab": { base: "/images/studio-foodtech-lab", w: 1280, h: 720 },
  "committee-boardroom": { base: "/images/committee-boardroom", w: 1600, h: 900 },
  "mentor-food-ops": { base: "/images/mentor-food-ops", w: 1200, h: 1200 },
  "mentor-ai-data": { base: "/images/mentor-ai-data", w: 1200, h: 1200 },
  "ecosystem-factory": { base: "/images/ecosystem-factory", w: 1600, h: 900 },
  "corporate-innovation-hub": { base: "/images/corporate-innovation-hub", w: 1600, h: 900 },
  "innovation-prize-trophy": { base: "/images/innovation-prize-trophy", w: 1600, h: 900 },
  "report-foodtech-cover": { base: "/images/report-foodtech-cover", w: 1280, h: 720 },
  "event-demo-day": { base: "/images/event-demo-day", w: 1600, h: 900 },
  "podcast-studio": { base: "/images/podcast-studio", w: 1600, h: 900 },
};

interface VisualSlotProps {
  slotId: string;
  label: string;
  aspect?: "hero" | "card" | "wide" | "portrait" | "cinema";
  showHoverArrow?: boolean;
  parallax?: boolean;
}

export function VisualSlot({
  slotId,
  label,
  aspect = "card",
  showHoverArrow = false,
  parallax = false,
}: VisualSlotProps) {
  const aspectClass =
    aspect === "hero"
      ? "aspect-[4/3] sm:aspect-square lg:aspect-[4/3]"
      : aspect === "cinema"
        ? "aspect-[16/9] sm:aspect-[21/9]"
        : aspect === "wide"
          ? "aspect-[16/9]"
          : aspect === "portrait"
            ? "aspect-square"
            : "aspect-[16/10]";

  const sizes =
    aspect === "hero"
      ? "(max-width: 640px) 90vw, (max-width: 1024px) 86vw, 580px"
      : aspect === "cinema"
        ? "(max-width: 640px) 92vw, 1200px"
        : aspect === "wide"
          ? "(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 560px"
          : "(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 320px";

  const entry = SLOT_BASE_MAP[slotId];
  const base = entry ? `${BASE_PATH}${entry.base}` : null;

  return (
    <div
      data-asset-slot={slotId}
      className={`group relative w-full overflow-hidden rounded-[22px] border border-[#133A27]/10 bg-[#EEF4F0] shadow-xs ${aspectClass}`}
    >
      {base && entry && (
        <img
          src={aspect === "hero" ? `${base}-640.webp` : `${base}-360.webp`}
          srcSet={
            slotId === "home-hero-main"
              ? `${base}-360.webp 360w, ${base}-420.webp 420w, ${base}-640.webp 640w, ${base}-960.webp 960w`
              : `${base}-360.webp 360w, ${base}-640.webp 640w, ${base}-960.webp 960w`
          }
          sizes={sizes}
          width={entry.w}
          height={entry.h}
          alt={label}
          loading={aspect === "hero" ? "eager" : "lazy"}
          fetchPriority={aspect === "hero" ? "high" : "auto"}
          decoding={aspect === "hero" ? "sync" : "async"}
          data-parallax-img={parallax ? "true" : undefined}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      )}
      {showHoverArrow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#133A27] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100"
        >
          <ArrowUpLeft className="h-4 w-4" />
        </span>
      )}
    </div>
  );
}
