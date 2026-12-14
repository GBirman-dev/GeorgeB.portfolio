import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Stats, WhatIDo, Work, Proof, Award, About } from "./components/Sections";
import { Logos } from "./components/Logos";
import { Reviews } from "./components/Reviews";
import { Contact, Footer } from "./components/Contact";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <Award />
        <Stats />
        <WhatIDo />
        <Work />
        <Proof />
        <Logos />
        <About />
        <Reviews />
      </main>
      <Contact />
      <Footer />
    </div>
  );
}
