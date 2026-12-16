import type { CSSProperties } from "react";
import { APP_URL, DEMO_STUDIO, formatRupiah, getStudioDetailUrl } from "../data/landingData";
import {
  DISPLAY_TITLE,
  MOTION_ARROW,
  Photo,
  PRIMARY_CTA,
  SECONDARY_CTA,
  StudioIcon,
  WIDE_CONTAINER,
} from "./StudioUiPrimitives";

interface HeroSectionProps {
  intro: boolean;
}

const HERO_IMAGE =
  DEMO_STUDIO.cover ||
  DEMO_STUDIO.photos[0] ||
  "https://res.cloudinary.com/oeoov1mk/image/upload/f_auto,q_auto,w_1200/v1796975641/caristudio/studios/studio-1750468195867-9298.webp";

export default function HeroSection({ intro }: HeroSectionProps) {
  const timing = (delaySeconds: number): CSSProperties => ({
    animationDelay: `${(intro ? 0.94 : 0) + delaySeconds}s`,
  });

  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#fff_24%,#fff8f6_100%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-42 -z-10 size-137.5 rounded-full border border-[#f2d7d4] before:absolute before:inset-6 before:rounded-full before:border before:border-[#f2d7d4] after:absolute after:inset-12 after:rounded-full after:border after:border-[#f2d7d4]"
      />

      <div
        className={`${WIDE_CONTAINER} grid items-center gap-9 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:grid-cols-[1.03fr_1fr] lg:gap-14 lg:pt-19 lg:pb-17.5`}
      >
        <div>
          <p
            style={timing(0)}
            className="inline-flex items-center gap-2 rounded-full border border-[#f0d5d3] bg-[#fff1ef] px-3 py-2 text-[12px] font-extrabold tracking-[0.11em] text-brand motion-safe:animate-rise"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-brand" />
            DIREKTORI STUDIO MUSIK BEKASI
          </p>

          <h1
            id="hero-title"
            style={timing(0.09)}
            className={`${DISPLAY_TITLE} mt-5 text-[clamp(2.55rem,6.2vw,4.9rem)] lg:text-[clamp(3rem,5.35vw,4.9rem)] motion-safe:animate-rise`}
          >
            Temukan studio
            <br className="hidden sm:block" /> musik yang cocok,
            <br className="hidden sm:block" /> <span className="text-brand">mulai berkarya.</span>
          </h1>

          <p
            style={timing(0.18)}
            className="mt-5 max-w-118.75 text-base leading-[1.75] text-muted sm:text-[17px] motion-safe:animate-rise"
          >
            Jelajahi studio latihan dan rekaman di berbagai kecamatan Bekasi. Cek harga per jam, fasilitas, dan lokasi
            sebelum pesan, semuanya dalam satu tempat.
          </p>

          <div style={timing(0.27)} className="mt-7 flex flex-wrap gap-3 motion-safe:animate-rise">
            <a href={APP_URL} className={`${PRIMARY_CTA} min-h-12.5 sm:px-6`}>
              Jelajahi CariStudio
              <StudioIcon name="arrow" className={MOTION_ARROW} />
            </a>
            <a href="#cara-kerja" className={`${SECONDARY_CTA} min-h-12.5 sm:px-6`}>
              Lihat Cara Kerjanya
              <StudioIcon name="downArrow" size={16} />
            </a>
          </div>
        </div>

        <div style={timing(0.31)} className="min-w-0 pt-2 pb-5 motion-safe:animate-rise">
          <div className="group relative isolate aspect-[1.12] rounded-[28px] bg-[#3a241f] shadow-[0_24px_55px_-26px_#58261f70] sm:aspect-[1.28]">
            <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
              <Photo
                src={HERO_IMAGE}
                alt={`Ruang studio musik ${DEMO_STUDIO.name} di ${DEMO_STUDIO.district}`}
                eager
                className="transition duration-700 motion-safe:group-hover:scale-[1.035]"
              />
            </div>

            <div className="absolute top-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2 sm:top-5 sm:right-5 sm:left-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#251a18] px-3 py-1.5 text-[12px] font-bold text-white">
                <span className="size-2 rounded-full bg-[#ff7979]" />
                PRATINJAU STUDIO
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-ink">
                <StudioIcon name="pin" size={14} className="text-brand" />
                Bekasi, Jawa Barat
              </span>
            </div>

            <a
              href={getStudioDetailUrl(DEMO_STUDIO)}
              className="absolute inset-x-3 -bottom-5 flex min-h-20 items-center gap-3 rounded-[20px] border border-[#f1e4e1] bg-white p-3 shadow-[0_12px_35px_-14px_#2f171958] transition motion-safe:hover:-translate-y-1 sm:inset-x-5 sm:gap-4 sm:p-4 sm:motion-safe:cs-float-card"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[13px] bg-blush text-brand sm:size-12">
                <StudioIcon name="note" size={21} />
              </span>
              <span className="min-w-0 flex-1 py-0.5">
                <span className={`${DISPLAY_TITLE} block truncate pb-0.5 text-base leading-tight sm:text-lg`}>
                  {DEMO_STUDIO.name}
                </span>
                <span className="mt-0.5 block text-sm font-semibold leading-[1.35] text-muted">
                  {formatRupiah(DEMO_STUDIO.price)} / jam{" "}
                  <span className="hidden xl:inline">· {DEMO_STUDIO.district}</span>
                </span>
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush text-brand sm:size-11">
                <StudioIcon name="corner" size={17} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
