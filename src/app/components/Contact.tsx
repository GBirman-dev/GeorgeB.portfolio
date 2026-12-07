import { useState } from "react";
import { CV, EMAIL, LINKEDIN } from "./lib";
import { Reveal } from "./Reveal";

export function Contact() {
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
    <section id="contact" className="on-mint bg-mint py-[var(--space-section)] px-6 md:px-20">
      <Reveal className="max-w-[1200px] mx-auto">
        <h2 className="text-title font-semibold text-ink">Let's talk.</h2>
        <p className="mt-5 text-ink/80 max-w-[60ch]">Open to full-time and contract roles. Lausanne, in person or hybrid in Switzerland, or remote.</p>
        <p className="mt-1 text-ink/80 max-w-[60ch]">Swiss B permit, no sponsorship needed.</p>
        <a href={`mailto:${EMAIL}`} className="mt-10 inline-block text-title font-semibold text-ink underline underline-offset-8 decoration-2 hover:opacity-70 break-all">
          {EMAIL}
        </a>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${EMAIL}`} className="btn-primary">Email me</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="min-h-11 px-3 inline-flex items-center font-semibold text-ink underline underline-offset-4 hover:opacity-70">LinkedIn</a>
          <button type="button" onClick={copy} className="min-h-11 px-3 font-semibold text-ink underline underline-offset-4 hover:opacity-70">
            {copied ? "Copied" : "Copy email"}
          </button>
          <a href={CV} download className="min-h-11 px-3 inline-flex items-center font-semibold text-ink underline underline-offset-4 hover:opacity-70">CV (PDF)</a>
          <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-paper px-6 md:px-20 py-10 text-sm text-ink/70">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} Georgi Birman · VerseDesign</span>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">LinkedIn</a>
      </div>
    </footer>
  );
}
