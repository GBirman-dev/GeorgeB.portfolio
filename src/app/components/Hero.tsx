import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { EMAIL } from "./lib";
<<<<<<< HEAD

const SENTENCE = "I turn unfinished products into ones people pay for.";

const INTRO = [
  "I started as a designer, so I naturally work at the intersection of user experience, business strategy and technology.",
  "At Hestiva, I took over an unfinished rental product with no established brand. Working alongside a three-person engineering team, I rebuilt it into KeyScout, reaching 350 paid subscriptions in eight months. It has since passed 500. When users started dropping off at the paywall, I led the checkout redesign and A/B testing from start to finish, increasing conversion by 45%.",
  "Earlier in my career, I delivered six digital product projects in 12 months across four sectors, including designing AFM-regulated investor journeys for a platform that raised €5.26M from private investors.",
  "I use rapid prototyping, including AI-assisted tools, to validate ideas before committing engineering resources. I believe successful product development doesn't end at launch; it starts with understanding what users actually do with what you've built.",
];
=======

const SENTENCE = "I turn unfinished products into ones people pay for.";

>>>>>>> claude/portfolio-intro-text-48d276

function Portrait() {
  // step 1 idle, step 2 hover/hold, step 3 after 1.2s: green gone until reload
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(false);
  const timer = useRef<number>();
  const start = () => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(true), 1200);
  };
  const stop = () => {
    clearTimeout(timer.current);
    setOn(false);
  };
  return (
    <div className="mx-auto w-[72%] md:w-full max-w-[440px] md:mr-0 md:ml-auto">
      <div
        role="img"
        aria-label="Engraved portrait of Georgi Birman"
        tabIndex={0}
        data-cursor="Hover"
        onPointerEnter={(e) => e.pointerType === "mouse" && start()}
        onPointerDown={start}
        onPointerLeave={stop}
        onPointerUp={(e) => e.pointerType !== "mouse" && stop()}
        onPointerCancel={stop}
        onContextMenu={(e) => e.preventDefault()}
        className={`portrait relative block w-full aspect-[4/5] overflow-hidden rounded-[24px] bg-mint ${on || done ? "portrait-on" : ""} ${done ? "portrait-done" : ""}`}
      >
        <span aria-hidden="true" className="portrait-tag absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-paper">
          <span className="size-2 rounded-full bg-lime" />
          <span className="tag-fine">Hover</span>
          <span className="tag-coarse">Hold</span>
        </span>
        <img
          src="/assets/brand/profile-4x5.webp"
          alt=""
          width={880}
          height={1100}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 size-full object-cover mix-blend-multiply"
        />
        <img
          src="/assets/brand/profile-hover-4x5.webp"
          alt=""
          aria-hidden="true"
          width={880}
          height={1100}
          loading="eager"
          decoding="sync"
          className="portrait-b absolute inset-0 size-full object-cover mix-blend-multiply"
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="px-6 md:px-20 pt-10 pb-14 md:pt-20 md:pb-20">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-12 gap-10 md:gap-14 items-end">
        <div className="md:col-span-7 md:order-1 order-2 md:self-center">
          <p className="mb-4 text-xl md:text-2xl font-semibold text-ink">Hi, I'm Georgi.</p>
          <h1 className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.05] md:leading-[1.02] tracking-[-0.03em] font-semibold text-ink max-w-[16em]">
            {SENTENCE.split(" ").map((word, i) => (
              <span key={i}>
                <span className="rise" style={{ animationDelay: `${i * 30}ms` }}>{word}</span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-7 font-mono text-sm text-ink/70">
            Growth Product Manager · Product designer by training · Based in Lausanne
<<<<<<< HEAD
=======
          </p>
          <p className="mt-7 text-lg leading-[1.6] text-ink/80 max-w-[60ch]">
            I started as a designer, so I work where user experience, business and technology meet. At Hestiva I rebuilt an unfinished rental product into KeyScout, now past 500 paid subscriptions, and lifted checkout conversion 45% through A/B testing.
>>>>>>> claude/portfolio-intro-text-48d276
          </p>
          <div className="mt-7 space-y-4 text-lg leading-[1.6] text-ink/80 max-w-[60ch]">
            {INTRO.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
            <a href="#work" className="btn-primary w-full sm:w-auto">
              See the work <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={`mailto:${EMAIL}`} className="link-grow">Get in touch</a>
          </div>
        </div>
        <div className="md:col-span-5 md:order-2 order-1">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
