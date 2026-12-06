import { useState } from "react";

const EMAIL = "birmangeorgi@gmail.com";

export function FooterCTA() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  return (
    <section id="contact" className="py-[var(--space-section)] px-6 md:px-20 bg-mint">
      <div className="max-w-7xl mx-auto">
        <p className="text-label font-mono uppercase text-ink/75">Contact</p>
        <h2 className="mt-3 text-display font-semibold text-ink">Let's talk.</h2>
        <p className="mt-4 text-base text-ink/80">Lausanne · B permit · Open to a contract</p>

        <a
          href={`mailto:${EMAIL}`}
          className="mt-8 inline-block text-title font-semibold text-ink underline underline-offset-8 decoration-2 hover:opacity-70 break-all"
        >
          {EMAIL}
        </a>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="px-6 py-3 min-h-11 bg-ink text-white rounded-xl hover:bg-[#0f1814] transition-colors font-medium"
          >
            Email me
          </a>
          <a
            href="https://www.linkedin.com/in/george-birman/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 min-h-11 border border-ink text-ink rounded-xl hover:bg-white/60 transition-colors font-medium"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={copy}
            className="px-6 py-3 min-h-11 text-ink font-medium underline underline-offset-4 hover:opacity-70"
          >
            {copied ? "Copied" : "Copy email"}
            <span className="sr-only" aria-live="polite">{copied ? " Email address copied" : ""}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
