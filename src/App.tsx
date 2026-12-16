import { useEffect, useState } from "react";
import CtaBannerSection from "./components/CtaBannerSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HighlightStrip from "./components/HighlightStrip";
import HowItWorksSection from "./components/HowItWorksSection";
import Navbar from "./components/Navbar";
import SplashScreen from "./components/SplashScreen";

function shouldShowSplashOnLoad(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return false;

  try {
    return !window.sessionStorage.getItem("caristudio-landing-opened");
  } catch {
    return true;
  }
}

export default function App() {
  const [intro] = useState<boolean>(shouldShowSplashOnLoad);
  const [routeKey, setRouteKey] = useState<string>(() =>
    typeof window !== "undefined" ? `${window.location.pathname}${window.location.search}${window.location.hash}` : "/",
  );

  useEffect(() => {
    if (intro) {
      try {
        window.sessionStorage.setItem("caristudio-landing-opened", "1");
      } catch {
        // Storage may be unavailable.
      }
    }

    const handleHashOrPopstate = () => {
      setRouteKey(`${window.location.pathname}${window.location.search}${window.location.hash}`);
    };

    window.addEventListener("hashchange", handleHashOrPopstate);
    window.addEventListener("popstate", handleHashOrPopstate);
    return () => {
      window.removeEventListener("hashchange", handleHashOrPopstate);
      window.removeEventListener("popstate", handleHashOrPopstate);
    };
  }, [intro]);

  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!revealEls.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealIfInView = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      const viewHeight = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= viewHeight * 0.92 && rect.bottom >= 0) {
        el.classList.add("is-visible");
        return true;
      }
      return false;
    };

    const pending = revealEls.filter((el) => !revealIfInView(el));
    if (!pending.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    );

    pending.forEach((el) => observer.observe(el));

    const onScrollCheck = () => {
      pending.forEach((el) => {
        if (!el.classList.contains("is-visible") && revealIfInView(el)) {
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener("scroll", onScrollCheck, { passive: true });
    window.addEventListener("resize", onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
      window.removeEventListener("resize", onScrollCheck);
    };
  }, [routeKey]);

  return (
    <div id="top" className="min-h-screen bg-white text-ink">
      <SplashScreen enabled={intro} />
      <Navbar routeKey={routeKey} intro={intro} />

      <main>
        <HeroSection intro={intro} />
        <HighlightStrip />
        <FeaturesSection />
        <HowItWorksSection />

        <CtaBannerSection />
      </main>

      <Footer />
    </div>
  );
}
