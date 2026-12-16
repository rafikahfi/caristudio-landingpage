import { FEATURE_CARDS } from "../data/landingData";
import Reveal from "./Reveal";
import {
  DISPLAY_TITLE,
  MOTION_ARROW,
  SECTION_LABEL,
  SECTION_TITLE,
  StudioIcon,
  WIDE_CONTAINER,
} from "./StudioUiPrimitives";

export default function FeaturesSection() {
  return (
    <section id="fitur" aria-labelledby="features-title" className={`${WIDE_CONTAINER} py-16 sm:py-20`}>
      <Reveal className="mx-auto max-w-[680px] text-center">
        <p className={SECTION_LABEL}>Dibuat untuk Musisi & Band</p>
        <h2 id="features-title" className={SECTION_TITLE}>
          Semua info studio
          <br className="hidden sm:block" /> dalam sekali cek.
        </h2>
        <p className="mt-4 text-base leading-7 text-muted">
          Tidak perlu buka banyak chat atau tab hanya untuk tahu harga, alamat, dan jam buka.
        </p>
      </Reveal>

      <div className="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
        {FEATURE_CARDS.map(({ id, icon, label, title, description, href, surfaceClass }, index) => (
          <Reveal key={id} delay={index * 75}>
            <a
              href={href}
              className={`group flex h-full flex-col items-start rounded-[24px] border p-6 transition duration-300 hover:shadow-[0_16px_40px_-23px_#3d151b40] motion-safe:hover:-translate-y-1 lg:p-7 ${surfaceClass}`}
            >
              <div className="flex w-full items-center justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-[15px] border border-[#f0d7d6] bg-white text-brand">
                  <StudioIcon name={icon} size={22} />
                </span>
                <StudioIcon name="corner" size={19} className={`${MOTION_ARROW} text-brand`} />
              </div>

              <p className="mt-6 text-[12px] font-extrabold tracking-[0.1em] text-brand">
                {`0${index + 1} — ${label.toUpperCase()}`}
              </p>
              <h3 className={`${DISPLAY_TITLE} mt-2 text-[23px]`}>{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
