import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Cases } from "./components/Cases";
import { Testimonials } from "./components/Testimonials";
import { FooterCTA } from "./components/FooterCTA";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <Hero />
      <Cases />
      <Testimonials />
      <FooterCTA />
      <Footer />
    </div>
  );
}
