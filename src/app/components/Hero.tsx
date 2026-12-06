import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="bg-[#E8F0EA] py-14 md:py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center">
          <div className="flex-shrink-0">
            <div className="bg-white rounded-3xl p-1 shadow-sm">
              <ImageWithFallback
                src="/assets/hero-profile/George-Birman-profile-photo.webp"
                alt="Georgi Birman"
                className="w-60 md:w-[280px] h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
          <div className="space-y-3 flex-1 min-w-0">
            <h1 className="text-3xl md:text-5xl font-bold leading-[1.12] text-[#1A2A22] max-w-lg">
              Product Owner for growth and platform products
            </h1>
            <p className="text-sm font-semibold tracking-wide text-[#1A2A22]/60 uppercase">
              Lausanne · Open to a contract
            </p>
            <p className="text-base text-gray-600 leading-relaxed max-w-lg">
              {/* TODO(georgi): -25% drop-off is left off until you confirm it came from the same A/B test as +45%.
                  TODO(georgi): "conversion" is unqualified until you confirm paid vs checkout. Add any v3 metric here. */}
              +45% conversion (A/B validated). KeyScout: 350 subscriptions in 8
              months. 18,000 active registered users at Hestiva Platforms, with
              platform v3 released with improved UX/UI.
            </p>
            <div className="flex gap-4 pt-3">
              <a href="mailto:birmangeorgi@gmail.com" className="px-6 py-3 bg-[#1A2A22] text-white rounded-xl hover:bg-[#0f1814] transition-colors font-medium">
                Get in touch
              </a>
              <a href="/Resume-Georgi-Birman.pdf" download className="px-6 py-3 border border-[#1A2A22] text-[#1A2A22] rounded-xl hover:bg-white/60 transition-colors font-medium">
                Download Resume
              </a>
            </div>
          </div>
        </div>
        {/* Swiss-ready strip */}
        {/* TODO(georgi): Georgi to confirm showing "EU citizen, B permit" publicly. If yes, add it as a <li> after Lausanne. Not rendered. */}
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#1A2A22]/80">
          <li>Based in Lausanne</li>
          <li>EN C1 / NL C1 / RU native / DE A2 / FR A1</li>
          <li>Available with 1 month notice</li>
        </ul>
      </div>
    </section>
  );
}
