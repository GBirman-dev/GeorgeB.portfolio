import { Link, Navigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { cases } from "../content/cases";
import { problems } from "../content/caseExtras";
import { Header } from "./components/Header";
import { Contact, Footer } from "./components/Contact";
import { CaseCard, Cover } from "./components/CaseCard";
import { Reveal } from "./components/Reveal";
import { EMAIL, findCase, view, type CaseView } from "./components/lib";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-12 gap-2 md:gap-8 py-8 border-t border-hairline">
      <h3 className="text-xl font-semibold text-ink md:col-span-3 md:sticky md:top-24 self-start">{label}</h3>
      <div className="md:col-span-9 max-w-[62ch] space-y-4 text-ink/90">{children}</div>
    </div>
  );
}

function Figure({ img }: { img: CaseView["imgs"][number] }) {
  const tall = img.h > img.w * 1.2;
  return (
    <figure className="md:col-span-9 md:col-start-4">
      <div className="overflow-hidden rounded-[24px] bg-mint/30">
        <img
          src={img.src}
          alt={img.alt}
          width={img.w}
          height={img.h}
          loading="eager"
          decoding="sync"
          style={{ aspectRatio: `${img.w} / ${img.h}` }}
          className={tall ? "mx-auto h-auto w-auto max-w-full md:max-w-[480px]" : "h-auto w-full"}
        />
      </div>
    </figure>
  );
}

export default function CasePage() {
  const { slug } = useParams();
  const found = findCase(slug);
  if (!found) return <Navigate to="/" replace />;
  const c = view(found);
  const next = view(cases[(cases.indexOf(found) + 1) % cases.length]);
  const chips = [["Role", c.role], ["With", c.team], ["Timeline", c.year]].filter(([, v]) => v);
  const [cover, ...rest] = c.imgs;
  const problem = problems[c.slug];

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main>
        <section className="px-6 md:px-20 pt-6 md:pt-10">
          <div className="max-w-[1200px] mx-auto">
            <Link to="/#work" className="inline-flex min-h-11 items-center gap-2 text-ink/80 hover:text-ink">
              <ArrowLeft className="size-4" aria-hidden="true" /> All work
            </Link>
            <h1 className="mt-4 text-[clamp(2.75rem,5.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">{c.title}</h1>
            <p className="mt-4 text-lg text-ink/80 max-w-[62ch]">{c.oneLiner}</p>
            {chips.length > 0 && (
              <dl className="mt-6 flex flex-wrap gap-3">
                {chips.map(([k, v]) => (
                  <div key={k} className="rounded-full border border-hairline bg-mint/30 px-4 py-2 font-mono text-xs">
                    <dt className="inline text-ink/70">{k}</dt>{" "}
                    <dd className="inline text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-6 text-xl font-semibold text-ink max-w-[62ch]">{c.metric}</p>
            <div className="mt-8 overflow-hidden rounded-[24px] bg-mint/30">
              {cover ? (
                <img src={cover.src} alt={cover.alt} width={cover.w} height={cover.h} loading="eager" fetchPriority="high" className="h-auto w-full" />
              ) : (
                <Cover c={c} eager />
              )}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-20 pt-[var(--space-section)]">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-title font-semibold text-ink max-w-3xl">What it is and how I made it</h2>
            <div className="mt-8">
              <Row label="What it is">
                <p>{c.whatItIs}</p>
                {problem && (
                  <>
                    <h4 className="pt-2 text-xl font-semibold text-ink">{problem.title}</h4>
                    <p>{problem.text}</p>
                  </>
                )}
              </Row>
              <Row label="How I made it"><p>{c.howIMadeIt}</p></Row>
              {rest.length > 0 && (
                <div className="grid md:grid-cols-12 gap-8 md:gap-y-12 pt-4">
                  {rest.map((img) => <Figure key={img.src} img={img} />)}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-20 pt-[var(--space-section)]">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-title font-semibold text-ink max-w-3xl">Decisions and what I learned</h2>
            <div className="mt-8">
              <Row label="Decisions">
                <ol className="space-y-6">
                  {c.decisions.map((d, i) => (
                    <li key={d} className="flex gap-4">
                      <span className="font-mono text-sm text-ink/70 pt-1">{String(i + 1).padStart(2, "0")}</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ol>
              </Row>
              <Row label="Conclusion"><p>{c.conclusion}</p></Row>
              {c.outcome && <Row label="Outcome"><p>{c.outcome}</p></Row>}
              <Row label="What I learned">
                <ul className="list-disc space-y-2 pl-5 marker:text-green">
                  {c.learned.slice(0, 3).map((l) => <li key={l}>{l}</li>)}
                </ul>
              </Row>
              <div className="border-t border-hairline pt-8">
                <a href={`mailto:${EMAIL}`} className="btn-primary">Email me</a>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="next" className="px-6 md:px-20 py-[var(--space-section)]">
          <Reveal className="max-w-[1200px] mx-auto">
            <h2 id="next" className="text-title font-semibold text-ink">Next case</h2>
            <div className="mt-8"><CaseCard c={next} /></div>
          </Reveal>
        </section>
      </main>
      <Contact />
      <Footer />
    </div>
  );
}
