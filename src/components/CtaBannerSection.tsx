import { APP_URL } from "../data/landingData";
import Reveal from "./Reveal";
import {
  DecorativeRings,
  MOTION_ARROW,
  PILL_BASE,
  SECTION_TITLE,
  StudioIcon,
  WIDE_CONTAINER,
} from "./StudioUiPrimitives";

export default function CtaBannerSection() {
  return (
    <section className={`${WIDE_CONTAINER} pb-16 sm:pb-20`} aria-labelledby="landing-cta-title">
      <Reveal className="relative isolate flex flex-wrap items-center justify-between gap-x-8 gap-y-7 overflow-hidden rounded-[28px] bg-brand p-7 text-white sm:px-11 sm:py-12">
        <DecorativeRings className="-right-32 -bottom-56" />

        <div className="relative max-w-[620px]">
          <p className="text-sm font-extrabold tracking-[0.12em] uppercase">Saatnya Mulai Berkarya</p>
          <h2 id="landing-cta-title" className={SECTION_TITLE}>
            Siap latihan atau rekaman hari ini?
          </h2>
          <p className="mt-4 max-w-[455px] text-base leading-7">
            Buka aplikasi CariStudio sekarang dan temukan studio musik yang cocok di sekitarmu.
          </p>
        </div>

        <div className="relative">
          <a
            href={APP_URL}
            className={`${PILL_BASE} bg-white text-brand hover:bg-[#fff0ee] focus-visible:outline-white sm:min-h-[52px] sm:px-6`}
          >
            Buka Website CariStudio
            <StudioIcon name="arrow" className={MOTION_ARROW} />
          </a>
          <p className="mt-3 text-sm font-semibold">Gratis diakses • Info studio wilayah Bekasi</p>
        </div>
      </Reveal>
    </section>
  );
}
