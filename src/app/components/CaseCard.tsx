import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { routeFor, type CaseView } from "./lib";

export function Cover({ c, eager = false, sizes }: { c: CaseView; eager?: boolean; sizes?: string }) {
  const crop = c.slug === "hestiva-platforms" || c.slug === "raw-idea"; // crops the iMac bezel so all four tiles match
  const [w, h] = c.thumbSize ?? [1600, 1000];
  return (
    <img
      src={c.thumb}
      srcSet={c.thumb.includes("project-thumbnails") ? `${c.thumb.replace(".webp", "-800.webp")} 800w, ${c.thumb} 1400w` : undefined}
      sizes={sizes ?? "(min-width: 768px) 560px, 92vw"}
      alt={`${c.title} case cover`}
      width={w}
      height={h}
      loading="eager"
      decoding="sync"
      style={{ objectPosition: c.slug === "hestiva-platforms" || c.slug === "raw-idea" ? "50% 15%" : "50% 40%" }}
      className={`aspect-[16/10] w-full object-cover transition-transform duration-[600ms] ease-[var(--ease)] ${crop ? "origin-top scale-[1.12] motion-safe:group-hover:scale-[1.16]" : "motion-safe:group-hover:scale-[1.04]"}`}
    />
  );
}

export function CaseCard({ c }: { c: CaseView }) {
  return (
    <Link
      to={routeFor(c)}
      data-cursor="Open"
      className="group flex h-full flex-col rounded-[24px] border border-hairline bg-paper p-5 md:p-6 transition-colors duration-300 hover:border-green focus-visible:border-green"
    >
      <div className="overflow-hidden rounded-2xl bg-mint/30">
        <Cover c={c} />
      </div>
      <h3 className="mt-6 text-2xl font-semibold text-ink">
        <span className="hl">{c.title}</span>
      </h3>
      <p className="mt-3 font-semibold text-ink">{c.metric}</p>
      <span className="link-grow mt-auto pt-5">
        Open case
        <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
