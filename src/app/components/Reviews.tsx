import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { reviews } from "../../content/reviews";
import { Reveal } from "./Reveal";

export function Reviews() {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [edge, setEdge] = useState<"start" | "mid" | "end">("start");
  const update = (el: HTMLElement) =>
    setEdge(el.scrollLeft < 8 ? "start" : el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 ? "end" : "mid");
  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 396, behavior: "smooth" });
  const arrow = "grid size-10 place-items-center rounded-full border border-ink text-ink transition-opacity hover:bg-mint/40 disabled:opacity-30 disabled:hover:bg-transparent";
  const stop = () => { drag.current = null; ref.current?.classList.remove("dragging"); };
  return (
    <section className="px-6 md:px-20 py-[var(--space-section)]">
      <Reveal className="max-w-[1200px] mx-auto">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-title font-semibold text-ink">Colleagues say</h2>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous review" disabled={edge === "start"} onClick={() => go(-1)} className={arrow}><ArrowLeft className="size-4" aria-hidden="true" /></button>
            <button type="button" aria-label="Next review" disabled={edge === "end"} onClick={() => go(1)} className={arrow}><ArrowRight className="size-4" aria-hidden="true" /></button>
          </div>
        </div>
        <ul
          ref={ref}
          aria-label="Colleague reviews, scrollable"
          tabIndex={0}
          data-cursor="Scroll"
          onScroll={(e) => update(e.currentTarget)}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") return;
            drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
            e.currentTarget.classList.add("dragging");
          }}
          onPointerMove={(e) => {
            if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
          }}
          onPointerUp={stop}
          onPointerLeave={stop}
          className="reviews mt-8 md:mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {reviews.map((r) => (
            <li key={r.name} className="w-[min(85vw,380px)] shrink-0 snap-start rounded-[24px] border border-hairline p-6 md:p-8 flex flex-col">
              <p className="text-ink/90">{r.text}</p>
              <div className="mt-auto flex items-center gap-3 pt-8">
                <img src={r.image} alt={r.name} width={48} height={48} loading="eager" decoding="async" draggable={false} className="size-12 shrink-0 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-ink">{r.name}</p>
                  <p className="text-sm text-ink/70">{r.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
