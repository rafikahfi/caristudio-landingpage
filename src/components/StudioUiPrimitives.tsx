import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Map,
  MapPin,
  Menu,
  Music,
  Search,
  Share2,
  Tag,
  X,
} from "lucide-react";
import type { StudioIconName } from "../types/studio";

export const WIDE_CONTAINER = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
export const DISPLAY_TITLE = "font-display font-extrabold tracking-[-0.055em] leading-[1.08]";
export const SECTION_TITLE = `${DISPLAY_TITLE} mt-3 text-[clamp(2rem,4.3vw,3.55rem)]`;
export const SECTION_LABEL = "text-sm font-extrabold uppercase tracking-[0.12em] text-brand";

export const PILL_BASE =
  "group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-bold transition duration-200 motion-safe:hover:-translate-y-0.5";
export const PRIMARY_CTA = `${PILL_BASE} bg-brand text-white hover:bg-[#a62031]`;
export const SECONDARY_CTA = `${PILL_BASE} border border-[#e4dad9] bg-white text-ink hover:border-brand hover:text-brand`;
export const MOTION_ARROW = "shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5";

export function StudioIcon({
  name,
  size = 18,
  className = "",
}: {
  name: StudioIconName;
  size?: number;
  className?: string;
}) {
  const props = { size, className, "aria-hidden": true as const, strokeWidth: 1.9 };

  switch (name) {
    case "search":
      return <Search {...props} />;
    case "pin":
      return <MapPin {...props} />;
    case "chevron":
      return <ChevronRight {...props} />;
    case "arrow":
      return <ArrowRight {...props} />;
    case "corner":
      return <ArrowUpRight {...props} />;
    case "share":
      return <Share2 {...props} />;
    case "menu":
      return <Menu {...props} />;
    case "close":
      return <X {...props} />;
    case "note":
      return <Music {...props} />;
    case "clock":
      return <Clock {...props} />;
    case "downArrow":
      return <ArrowDown {...props} />;
    case "tag":
      return <Tag {...props} />;
    case "map":
      return <Map {...props} />;
  }
}

export function Equalizer({ animated = false }: { animated?: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex h-5 items-center gap-[3px]">
      {[8, 14, 20, 12, 7].map((height, index) => (
        <i
          key={index}
          style={{ height, animationDelay: `${index * -105}ms` }}
          className={`w-[2px] rounded-full bg-current ${animated ? "motion-safe:group-hover:animate-beat" : ""}`}
        />
      ))}
    </span>
  );
}

export function BrandMark() {
  return (
    <a
      href="#beranda"
      aria-label="CariStudio, kembali ke beranda"
      className="inline-flex min-h-11 items-center gap-2.5 rounded-lg font-display text-[22px] font-extrabold tracking-[-0.055em] text-ink"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand text-white">
        <Equalizer />
      </span>
      <span>
        CariStudio<span className="text-brand">.</span>
      </span>
    </a>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`grid h-full w-full place-content-center justify-items-center gap-2 bg-[#302226] p-3 text-center text-sm text-white ${className}`}
      >
        <StudioIcon name="note" size={26} />
        <span>Foto belum tersedia</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function DecorativeRings({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute size-[480px] rounded-full border border-white/20 before:absolute before:inset-9 before:rounded-full before:border before:border-white/20 after:absolute after:inset-17 after:rounded-full after:border after:border-white/20 ${className}`}
    />
  );
}
