// TODO(georgi): one human detail for the stat strip. It stays hidden while this is empty.
const HUMAN_DETAIL = "";

const SENTENCE = "I turn half-built products into things people pay for.";

const strip = [
  { label: "Role", value: "Technical Product Owner" },
  { label: "Based", value: "Lausanne" },
  { label: "Availability", value: "Open to a contract" },
  { label: "Languages", value: "EN C1 · NL C1 · RU native · DE A2" },
  ...(HUMAN_DETAIL ? [{ label: "One more thing", value: HUMAN_DETAIL }] : []),
];

export function Hero() {
  return (
    <section className="bg-paper px-6 md:px-20 pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7 md:order-1">
            <h1 className="text-display font-semibold text-ink max-w-3xl">
              {SENTENCE.split(" ").map((word, i) => (
                <span key={i}>
                  <span className="rise" style={{ animationDelay: `${i * 30}ms` }}>
                    {word}
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p className="mt-6 text-lg text-ink/80 max-w-xl">
              Technical Product Owner | Growth and Platform | UX/UI Design Background
            </p>
            <p className="mt-2 text-base text-ink/70">
              Lausanne · B permit · Open to a contract
            </p>
            <div className="flex flex-wrap gap-4 pt-8">
              <a
                href="mailto:birmangeorgi@gmail.com"
                className="px-6 py-3 min-h-11 bg-ink text-white rounded-xl hover:bg-[#0f1814] transition-colors font-medium"
              >
                Get in touch
              </a>
              <a
                href="/Resume-Georgi-Birman.pdf"
                download
                className="px-6 py-3 min-h-11 border border-ink text-ink rounded-xl hover:bg-white/60 transition-colors font-medium"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* TODO(georgi): swap this placeholder for the new avatar (4:5, under 80 KB). */}
          <div className="hidden md:flex md:col-span-5 md:order-2 md:justify-end">
            <div
              aria-hidden="true"
              className="w-40 md:w-full max-w-sm aspect-[4/5] rounded-[24px] bg-mint"
            />
          </div>
        </div>

        <dl className="mt-14 md:mt-20 pt-8 border-t border-hairline grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6">
          {strip.map((item) => (
            <div key={item.label}>
              <dt className="text-label font-mono uppercase text-ink/75">{item.label}</dt>
              <dd className="mt-1 text-base font-medium text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
