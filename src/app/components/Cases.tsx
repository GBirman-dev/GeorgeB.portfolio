import { Link } from "react-router";
import { CheckoutToggle } from "./CheckoutToggle";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Cases() {
  return (
    <section id="work" className="bg-white px-6 md:px-20 py-[var(--space-section)]">
      <div className="max-w-7xl mx-auto">
        <p className="text-label font-mono uppercase text-ink/75">Selected work</p>
        <h2 className="mt-3 text-title font-semibold text-ink max-w-2xl">
          Products I took from first version to paying users
        </h2>

        {/* Case 1: KeyScout, with the toggle */}
        <article className="mt-12 grid md:grid-cols-2 gap-10 md:gap-14 items-start">
          <div>
            <p className="text-label font-mono uppercase text-ink/75">KeyScout · Co-creator, product lead</p>
            <h3 className="mt-3 text-title font-semibold text-ink">From Lailaps to v2</h3>
            <p className="mt-6 text-number font-semibold text-ink tabular-nums">350</p>
            <p className="text-lg text-ink/80">subscriptions in 8 months, with 3 engineers (2 backend, 1 frontend)</p>
            <p className="mt-6 text-base text-ink/80 max-w-md">
              Lailaps became KeyScout v1, where we tested what did not work. v2 shipped a much
              better flow, and we A/B tested v1 against v2.
            </p>
            <a
              href="https://keyscout.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 min-h-11 py-2 text-ink font-medium underline underline-offset-4 hover:opacity-70"
            >
              View KeyScout
            </a>
          </div>
          <CheckoutToggle />
        </article>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {/* Case 2: Hestiva v3 */}
          <article className="rounded-[24px] bg-paper p-6 md:p-8 flex flex-col">
            <div className="rounded-2xl overflow-hidden bg-white">
              <ImageWithFallback
                src="/assets/project-hestiva-platforms/Old-new-side-by-side.webp"
                alt="Hestiva homepage before and after the redesign"
                width={1400}
                height={933}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="mt-6 text-label font-mono uppercase text-ink/75">Hestiva Platforms · Feb 2025 to present</p>
            <h3 className="mt-2 text-2xl font-semibold text-ink">Platform v3</h3>
            <p className="mt-4 text-number font-semibold text-ink tabular-nums">18,000</p>
            <p className="text-lg text-ink/80">active registered users</p>
            <p className="mt-4 text-base text-ink/80">Released with improved UX/UI.</p>
            <Link
              to="/project/hestiva-platforms"
              className="inline-block mt-6 min-h-11 py-2 text-ink font-medium underline underline-offset-4 hover:opacity-70"
            >
              Case study
            </Link>
          </article>

          {/* Case 3: placeholder for the Wave 2 AI workflow demo */}
          <article className="rounded-[24px] border border-dashed border-ink/30 p-6 md:p-8 flex flex-col justify-center">
            <p className="text-label font-mono uppercase text-ink/75">Coming in January</p>
            <h3 className="mt-2 text-2xl font-semibold text-ink">How I use AI day to day</h3>
            <p className="mt-4 text-base text-ink/80 max-w-md">
              A walkthrough of my own AI workflow, with names and personal data removed.
            </p>
          </article>
        </div>

        <p className="mt-10 text-base text-ink/70">Also: A/B tested landing pages for investments.</p>
      </div>
    </section>
  );
}
