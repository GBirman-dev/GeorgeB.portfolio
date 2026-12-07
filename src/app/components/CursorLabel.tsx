import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/** 72px lime label following the pointer. Elements opt in with data-cursor="Text". Fine pointers only. */
export function CursorLabel() {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const [text, setText] = useState("");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  const { pathname } = useLocation();
  useEffect(() => setText(""), [pathname]);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);
  useEffect(() => {
    if (!fine || reduce) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      setText(el?.getAttribute("data-cursor") ?? "");
    };
    const leave = () => setText("");
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [fine, reduce, x, y]);

  if (!fine || reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ scale: text ? 1 : 0 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-50 grid size-[72px] place-items-center rounded-full bg-lime font-mono text-xs uppercase tracking-wider text-ink"
    >
      {text}
    </motion.div>
  );
}
