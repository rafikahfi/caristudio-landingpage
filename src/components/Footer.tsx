import { NAV_LINKS } from "../data/landingData";
import Reveal from "./Reveal";
import { BrandMark, SECTION_LABEL, StudioIcon, WIDE_CONTAINER } from "./StudioUiPrimitives";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/rkahfiy" },
  { label: "GitHub", href: "https://github.com/rafikahfi" },
] as const;

export default function Footer() {
  return (
    <footer id="tentang-kami" className="border-t border-[#eee4e1] bg-[#fcf8f6]">
      <div className={WIDE_CONTAINER}>
        <div className="grid gap-x-8 gap-y-6 py-9 sm:grid-cols-[minmax(0,1.5fr)_1fr_1fr] sm:py-12">
          <Reveal>
            <BrandMark />
            <p className="mt-2 max-w-[350px] text-sm leading-6 text-muted">
              CariStudio membantu musisi dan band menemukan ruang latihan dan rekaman di Bekasi dan sekitarnya.
            </p>
            <p className="mt-3 text-sm font-extrabold text-brand">Temukan. Berkarya. Bermusik.</p>
          </Reveal>

          <div>
            <h2 className={SECTION_LABEL}>Jelajahi</h2>
            <nav aria-label="Navigasi footer" className="mt-2 flex flex-wrap gap-x-4 sm:grid">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-muted transition hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className={SECTION_LABEL}>Mari Terhubung</h2>
            <div className="mt-2 flex flex-wrap gap-x-4 sm:grid">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition hover:text-brand"
                >
                  <span>{item.label}</span>
                  <StudioIcon name="corner" size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="border-t border-line py-5 text-sm text-muted">© 2026 CariStudio. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
