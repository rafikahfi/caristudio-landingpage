import { useEffect, useState } from "react";

interface SplashScreenProps {
  enabled: boolean;
  onFinish?: () => void;
}

export default function SplashScreen({ enabled, onFinish }: SplashScreenProps) {
  const [widthPercent, setWidthPercent] = useState(18);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(enabled);

  useEffect(() => {
    if (!enabled) return;

    const step1 = window.setTimeout(() => setWidthPercent(86), 80);
    const step2 = window.setTimeout(() => setWidthPercent(100), 480);
    const fadeTimer = window.setTimeout(() => setFading(true), 740);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      onFinish?.();
    }, 1120);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [enabled, onFinish]);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand text-white transition-all duration-400 ease-out ${
        fading ? "pointer-events-none opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <span className="inline-flex items-center gap-3 font-display text-4xl font-extrabold tracking-[-0.055em] sm:text-5xl">
          <span className="inline-flex h-6 items-center gap-[3px]">
            {[8, 14, 20, 12, 7].map((height, index) => (
              <i
                key={index}
                style={{ height, animationDelay: `${index * -105}ms` }}
                className="w-[3px] rounded-full bg-white motion-safe:animate-beat"
              />
            ))}
          </span>
          CariStudio.
        </span>

        <div className="h-[3px] w-32 overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full rounded-full bg-white transition-[width] duration-400 ease-out"
            style={{ width: `${widthPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
