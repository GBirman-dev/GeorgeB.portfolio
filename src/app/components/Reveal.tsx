import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fade up once. Content is visible by default (no-JS, SSR, before hydration):
 * the hidden state is added by JS only for elements still below the fold,
 * and removed generously early (200px before entering the viewport).
 */
export function Reveal({
  children, className = "", delay = 0, as = "div",
}: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" | "article" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < innerHeight + 200) return;
    el.style.transitionDelay = `${Math.min(delay, 3) * 70}ms`;
    el.classList.add("rv-hide");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.remove("rv-hide"); io.disconnect(); }
    }, { rootMargin: "0px 0px 200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  const Tag = as as "div";
  return <Tag ref={ref as React.RefObject<HTMLDivElement>} className={`rv ${className}`}>{children}</Tag>;
}
