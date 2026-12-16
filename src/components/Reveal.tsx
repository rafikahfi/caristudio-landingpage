import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const safeDelay = Math.max(0, Number(delay) || 0);
  const style: CSSProperties | undefined =
    safeDelay > 0 ? ({ "--delay": `${safeDelay}ms` } as CSSProperties) : undefined;

  return (
    <div className={`reveal ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
