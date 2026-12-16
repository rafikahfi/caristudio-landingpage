import { useState } from "react";
import { DEMO_STUDIO, formatRupiah, getStudioDetailUrl, HOW_IT_WORKS_STEPS } from "../data/landingData";
import Reveal from "./Reveal";
import {
  DISPLAY_TITLE,
  MOTION_ARROW,
  Photo,
  PRIMARY_CTA,
  SECONDARY_CTA,
  SECTION_LABEL,
  SECTION_TITLE,
  StudioIcon,
  WIDE_CONTAINER,
} from "./StudioUiPrimitives";

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [startTime, setStartTime] = useState("19:00");
  const [durationHours, setDurationHours] = useState(2);

  const mapQuery = DEMO_STUDIO.location
    ? `${DEMO_STUDIO.location.lat},${DEMO_STUDIO.location.lng}`
    : `${DEMO_STUDIO.name}, ${DEMO_STUDIO.district}`;

  const currentStep = HOW_IT_WORKS_STEPS[activeStep] ?? HOW_IT_WORKS_STEPS[0];

  return (
    <section id="cara-kerja" aria-labelledby="how-title" className="border-y border-[#f0e5e1] bg-[#fcf8f6]">
      <div className={`${WIDE_CONTAINER} grid gap-x-14 gap-y-7 py-14 sm:py-[76px] lg:grid-cols-[1fr_1fr] lg:gap-y-4`}>
        <Reveal className="lg:col-start-2">
          <p className={SECTION_LABEL}>Mulai dalam Sebentar</p>
          <h2 id="how-title" className={SECTION_TITLE}>
            Dari cari studio sampai siap jamming.
          </h2>
        </Reveal>

        <div
          aria-label="Langkah pencarian studio"
          role="group"
          className="grid content-start gap-2 lg:col-start-2 lg:row-start-2"
        >
          {HOW_IT_WORKS_STEPS.map((item, index) => {
            const isSelected = index === activeStep;
            return (
              <Reveal key={item.stepNumber} delay={index * 65}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isSelected}
                  aria-controls="alur-preview"
                  className={`group flex min-h-11 w-full items-center gap-3 rounded-[18px] border px-3 py-3 text-left transition duration-200 sm:gap-4 sm:px-4 ${
                    isSelected
                      ? "border-[#edccca] bg-white shadow-sm"
                      : "border-transparent hover:border-[#edccca] hover:bg-white"
                  }`}
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-extrabold transition-colors duration-200 ${
                      isSelected ? "bg-brand text-white" : "bg-blush text-brand"
                    }`}
                  >
                    {item.stepNumber}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-extrabold">{item.title}</span>
                    <span className="mt-0.5 block text-sm leading-6 text-muted">{item.description}</span>
                  </span>
                  <StudioIcon name="chevron" size={16} className={`${MOTION_ARROW} text-brand`} />
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="relative grid min-w-0 place-items-center overflow-hidden rounded-[26px] bg-[#f6dfda] px-4 py-6 sm:p-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-28 size-[350px] rounded-full border border-[#e5b8b2] before:absolute before:inset-8 before:rounded-full before:border before:border-[#e5b8b2] after:absolute after:inset-16 after:rounded-full after:border after:border-[#e5b8b2]"
          />

          <div
            id="alur-preview"
            className="cs-phone-shell relative w-full max-w-[325px] rounded-[27px] border-[5px] border-[#292023] bg-white p-3 shadow-[0_22px_55px_-27px_#53232885] sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-extrabold">
                <span className="grid size-7 place-items-center rounded-lg bg-brand text-white transition-transform duration-200">
                  <StudioIcon name={currentStep.icon} size={15} />
                </span>
                CariStudio
              </span>
              <span
                key={currentStep.stepNumber}
                className="rounded-full bg-blush px-2.5 py-1 text-[12px] font-extrabold text-brand motion-safe:animate-step-in"
              >
                LANGKAH {currentStep.stepNumber}
              </span>
            </div>

            <div className="relative h-28 overflow-hidden rounded-xl bg-[#392321] sm:h-36">
              <Photo src={DEMO_STUDIO.photos[0] || DEMO_STUDIO.cover} alt={`Ruang latihan ${DEMO_STUDIO.name}`} />
            </div>

            <div className="my-3">
              <p className="flex items-center gap-1 text-sm font-semibold text-muted">
                <StudioIcon name="pin" size={14} className="text-brand" />
                {DEMO_STUDIO.district}
              </p>
              <h3 className={`${DISPLAY_TITLE} mt-1 text-lg`}>{DEMO_STUDIO.name}</h3>
              <p className="mt-1 text-sm font-extrabold text-brand">{formatRupiah(DEMO_STUDIO.price)} / jam</p>
            </div>

            <div className={`cs-step-panel ${activeStep === 0 ? "is-open" : ""}`}>
              <div className="cs-step-panel-inner">
                <a href="#studio" className={`${SECONDARY_CTA} w-full`}>
                  <StudioIcon name="search" size={16} />
                  Coba filter kecamatan
                </a>
              </div>
            </div>

            <div className={`cs-step-panel ${activeStep === 1 ? "is-open" : ""}`}>
              <div className="cs-step-panel-inner">
                <div className="rounded-xl bg-blush p-3 text-sm text-muted">
                  <span className="flex items-center gap-2 font-bold text-ink">
                    <StudioIcon name="clock" size={15} className="text-brand" />
                    Jam operasional
                  </span>
                  <p className="mt-1">{DEMO_STUDIO.hours} WIB</p>
                </div>
              </div>
            </div>

            <div className={`cs-step-panel ${activeStep === 2 ? "is-open" : ""}`}>
              <div className="cs-step-panel-inner">
                <div className="rounded-xl bg-blush p-3">
                  <p className="mb-2 text-sm leading-5 text-muted">{DEMO_STUDIO.address}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`${SECONDARY_CTA} w-full`}
                  >
                    <StudioIcon name="map" size={16} />
                    Lihat Peta
                  </a>
                </div>
              </div>
            </div>

            <div className={`cs-step-panel ${activeStep === 3 ? "is-open" : ""}`}>
              <div className="cs-step-panel-inner">
                <div className="rounded-xl bg-blush p-3">
                  <div className="grid grid-cols-2 gap-2">
                    <label className="grid min-w-0 gap-1 text-sm font-bold">
                      Jam mulai
                      <input
                        type="time"
                        value={startTime}
                        onChange={(event) => setStartTime(event.target.value)}
                        className="min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-1.5 text-sm"
                      />
                    </label>
                    <label className="grid min-w-0 gap-1 text-sm font-bold">
                      Durasi
                      <select
                        value={durationHours}
                        onChange={(event) => setDurationHours(Number(event.target.value))}
                        className="min-h-11 min-w-0 rounded-lg border border-line bg-white px-1.5 text-sm"
                      >
                        {[1, 2, 3, 4].map((value) => (
                          <option key={value} value={value}>
                            {value} jam
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <p className="mt-2 text-sm text-muted" role="status">
                    {startTime ? `${startTime} WIB · ` : ""}Estimasi {formatRupiah(DEMO_STUDIO.price * durationHours)}
                  </p>
                  <a href={getStudioDetailUrl(DEMO_STUDIO)} className={`${PRIMARY_CTA} mt-2 w-full`}>
                    Pesan di CariStudio
                    <StudioIcon name="corner" size={15} />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm text-muted">Pratinjau, bukan pemesanan.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
