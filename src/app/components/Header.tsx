import { useEffect, useState } from "react";
import { Link } from "react-router";
import { CV, EMAIL } from "./lib";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 bg-paper border-b transition-colors ${scrolled ? "border-hairline" : "border-transparent"}`}>
      <div className="px-6 md:px-20">
      <div className="max-w-[1200px] mx-auto h-16 flex items-center justify-between">
        <Link to="/" aria-label="Georgi Birman, home" className="inline-flex min-h-11 items-center">
          <img src="/assets/brand/logo.webp" alt="" width={86} height={64} className="h-8 w-auto" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6">
          <Link to="/#work" className="hidden md:inline text-ink hover:underline underline-offset-4">Work</Link>
          <Link to="/#about" className="hidden md:inline text-ink hover:underline underline-offset-4">About</Link>
          <a href={CV} download className="hidden md:inline text-ink hover:underline underline-offset-4">CV</a>
          <a href={`mailto:${EMAIL}`} className="btn-ghost !min-h-11 !px-5">Contact</a>
        </nav>
      </div>
      </div>
    </header>
  );
}
