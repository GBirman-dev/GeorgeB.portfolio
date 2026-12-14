import { ArrowUpRight } from "lucide-react";
import { cases, award, about, experience } from "../../content/cases";
import { CaseCard } from "./CaseCard";
import { CheckoutToggle } from "./CheckoutToggle";
import { Reveal } from "./Reveal";
import { view } from "./lib";

const DOING = [
  ["Product ownership", "Roadmaps, backlogs and metrics engineering can ship, from discovery to paying users."],
  ["UX/UI design", "Flows, design systems and prototypes in Figma, built to be handed over and delivered."],
  ["Growth and platform", "Sign-up steps, side-by-side tests and partnerships that turn a working product into a growing one."],
];

export function Award() {
  return (
    <section aria-label="Award" className="on-mint bg-mint px-6 md:px-20 py-8 md:py-10">
      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-ink text-lg font-semibold leading-snug">
            <span className="font-mono">{award.name}</span> {award.title}, {award.date}
          </p>
          <p className="mt-1 text-sm text-ink/70">{award.role}</p>
        </div>
        <a href={award.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline underline-offset-4 hover:opacity-70">
          Read in Computable <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

const STATS = [
  ["500+", "Paid subscriptions, KeyScout"],
<<<<<<< HEAD
  ["+45%", "Checkout conversion improvement"],
  ["€5.26M", "Raised by platform with investor journeys I designed"],
  ["8 yrs", "Product and design experience"],
=======
  ["+45%", "Checkout conversion, Hestiva"],
  ["€5.26M", "Raised through investor journeys I designed"],
>>>>>>> claude/portfolio-intro-text-48d276
];

export function Stats() {
  return (
    <section aria-label="Key results" className="px-6 md:px-20 pt-[var(--space-half)]">
<<<<<<< HEAD
      <dl className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        {STATS.map(([n, l], i) => (
          <Reveal key={n} delay={i} className="border-t border-hairline pt-5 flex flex-col-reverse">
=======
      <dl className="max-w-[1200px] mx-auto grid sm:grid-cols-3 gap-x-5 md:gap-x-6 gap-y-8">
        {STATS.map(([n, l], i) => (
          <Reveal key={n} delay={i} className="border-t border-hairline pt-5 flex flex-col-reverse justify-end">
>>>>>>> claude/portfolio-intro-text-48d276
            <dt className="mt-2 text-ink/70">{l}</dt>
            <dd className="text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.02em] text-ink">{n}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

export function WhatIDo() {
  return (
    <section className="px-6 md:px-20 pt-[var(--space-section)]">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="sr-only">What I do</h2>
        <ul className="grid md:grid-cols-3 gap-5 md:gap-6">
          {DOING.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i} className="rounded-[24px] border border-hairline p-6 md:p-8">
              <h3 className="text-2xl font-semibold text-ink">{t}</h3>
              <p className="mt-3 text-ink/80">{d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="px-6 md:px-20 pt-[var(--space-section)]">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-title font-semibold text-ink">Selected work</h2>
        <ul className="mt-8 md:mt-12 grid md:grid-cols-2 gap-5 md:gap-8">
          {cases.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i % 2}>
              <CaseCard c={view(c)} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Proof() {
  return (
    <section className="px-6 md:px-20 pt-[var(--space-section)] pb-6 md:pb-0">
      <Reveal className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-start">
        <div>
          <h2 className="text-title font-semibold text-ink">Hestiva paywall test</h2>
          <p className="mt-6 md:mt-8 text-lg leading-[1.6] text-ink/80 max-w-[60ch]">
            I tested changes to the paid sign-up screen (the paywall) side by side. Paid conversion rose 45%, from 14% to 20.3%, and drop-off fell 25%, from 74% to 55.5%, across 18,000 monthly users.
          </p>
        </div>
        <CheckoutToggle />
      </Reveal>
      <Reveal className="max-w-[1200px] mx-auto mt-12 md:mt-16 border-t border-hairline pt-6 md:pt-8 flex flex-wrap items-center justify-between gap-x-8">
        <p className="text-ink"><span className="font-semibold">KeyScout:</span> co-created, from 0 to 500+ users.</p>
        <a href="https://keyscout.com/" target="_blank" rel="noopener noreferrer" className="link-grow">
          View KeyScout <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="px-6 md:px-20 pt-[var(--space-half)]">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16">
        <Reveal>
          <h2 className="text-title font-semibold text-ink">{about.title}</h2>
          <div className="mt-8 md:mt-12 space-y-3 text-ink/80 max-w-[60ch]">
            {about.summary.map((l) => <p key={l}>{l}</p>)}
          </div>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="sr-only">Experience</h2>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {experience.map((e) => (
              <li key={e.role} className="py-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4">
                  <p className="text-ink font-semibold">{e.role}, {e.company}</p>
                  <p className="font-mono text-sm text-ink/70 whitespace-nowrap">{e.period}</p>
                </div>
                <ul className="mt-3 list-disc pl-5 text-ink/80 marker:text-green">
                  {e.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
