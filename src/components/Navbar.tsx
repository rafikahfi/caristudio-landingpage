import { useRef, useState } from "react";
import { APP_URL, NAV_LINKS } from "../data/landingData";
import { BrandMark, MOTION_ARROW, StudioIcon, WIDE_CONTAINER } from "./StudioUiPrimitives";

interface NavbarProps {
  routeKey: string;
  intro: boolean;
}

async function copyCurrentUrl(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function Navbar({ routeKey, intro }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const shareTriggerRef = useRef<HTMLButtonElement>(null);

  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey);
    setMenuOpen(false);
    setShareStatus("");
  }

  const handleShare = async () => {
    setMenuOpen(false);
    if (navigator.share) {
      try {
        await navigator.share({ title: "CariStudio", url: window.location.href });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    dialogRef.current?.showModal();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-white/95 backdrop-blur-md">
      <div
        className={`${WIDE_CONTAINER} relative flex h-[72px] items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] ${
          intro ? "motion-safe:cs-nav-enter" : ""
        }`}
      >
        <div>
          <BrandMark />
        </div>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-bold text-muted transition hover:bg-[#faf6f6] hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1.5 sm:gap-2">
          <button
            ref={shareTriggerRef}
            type="button"
            onClick={handleShare}
            aria-label="Bagikan halaman"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand"
          >
            <StudioIcon name="share" size={17} />
          </button>

          <a
            href={APP_URL}
            aria-label="Buka CariStudio"
            className="group inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition duration-200 hover:bg-[#a62031] motion-safe:hover:-translate-y-0.5 sm:h-11 sm:w-auto sm:gap-2.5 sm:px-5 sm:text-sm sm:font-bold"
          >
            <span className="hidden sm:inline">Buka CariStudio</span>
            <StudioIcon name="corner" size={16} className={MOTION_ARROW} />
          </a>

          <button
            ref={menuTriggerRef}
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          >
            <StudioIcon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>

        {menuOpen && (
          <nav
            id="menu-mobile"
            aria-label="Navigasi seluler"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                menuTriggerRef.current?.focus();
              }
            }}
            className="cs-mobile-menu is-open absolute inset-x-5 top-[calc(100%+8px)] space-y-1 rounded-2xl border border-line bg-white p-2 shadow-xl lg:hidden [&>a]:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center rounded-xl px-3.5 text-sm font-bold text-muted transition hover:bg-[#faf6f6] hover:text-brand"
              >
                {item.label}
              </a>
            ))}
            <a
              href={APP_URL}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a62031]"
            >
              Buka CariStudio
              <StudioIcon name="corner" size={16} />
            </a>
          </nav>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="share-title"
        onClose={() => {
          setShareStatus("");
          shareTriggerRef.current?.focus();
        }}
        className="m-auto w-[min(92vw,440px)] rounded-[24px] border border-line bg-white p-6 text-ink shadow-xl backdrop:bg-black/45"
      >
        <form method="dialog" className="flex items-center justify-between gap-2">
          <h2 id="share-title" className="font-display text-2xl font-extrabold tracking-[-0.04em]">
            Bagikan CariStudio
          </h2>
          <button
            type="submit"
            aria-label="Tutup dialog"
            className="grid size-11 place-items-center rounded-full bg-blush text-crimson"
          >
            <StudioIcon name="close" />
          </button>
        </form>

        <p className="my-3 text-sm text-muted">Bagikan tautan halaman ini ke teman band atau musisi lain.</p>

        <input
          aria-label="Tautan halaman"
          className="min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink focus:border-crimson"
          readOnly
          value={typeof window !== "undefined" ? window.location.href : ""}
          onFocus={(e) => e.currentTarget.select()}
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-crimson px-5 text-sm font-bold text-white transition hover:bg-[#a01829]"
            onClick={async () => {
              const ok = await copyCurrentUrl(window.location.href);
              setShareStatus(ok ? "Tautan disalin." : "Salin tautan dari kolom di atas.");
            }}
          >
            Salin tautan
          </button>
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-bold text-ink transition hover:border-crimson hover:text-crimson"
            href={`https://wa.me/?text=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.href : APP_URL,
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
            <StudioIcon name="corner" size={15} />
          </a>
        </div>

        {shareStatus && (
          <p className="mt-3 text-sm font-semibold text-muted" role="status">
            {shareStatus}
          </p>
        )}
      </dialog>
    </header>
  );
}
