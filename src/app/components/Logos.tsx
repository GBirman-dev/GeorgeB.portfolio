const SOFT = ["borgplaats.webp", "dotswan.webp", "aminahcapital.webp", "fundforward.webp"]; // low-res sources, shown smaller
const LOGOS: [string, string, number, number][] = [
  ["Hestiva Platforms", "hestiva.svg", 200, 25],
  ["KeyScout", "keyscout.svg", 142, 27],
  ["LeadMind Agency", "leadmind.webp", 630, 114],
  ["Tanaruz Boats", "tanaruz.svg", 120, 10],
  ["Raw Idea", "rawidea.svg", 145, 48],
  ["Thuisborg", "thuisborg.svg", 181, 36],
  ["Borgplaats", "borgplaats.webp", 221, 34],
  ["Aminah Capital", "aminahcapital.webp", 197, 43],
  ["FundForward", "fundforward.webp", 241, 40],
  ["dotSwan", "dotswan.webp", 134, 31],
];

function List({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-list" aria-hidden={hidden || undefined}>
      {LOGOS.map(([name, file, w, h]) => (
        <li key={name}>
          <img src={`/assets/logos/${file}`} alt={hidden ? "" : name} width={w} height={h} loading="eager" decoding="async" className={`marquee-logo${SOFT.includes(file) ? " soft" : ""}`} />
        </li>
      ))}
    </ul>
  );
}

export function Logos() {
  return (
    <section className="py-[var(--space-half)]">
      <h2 className="sr-only">Companies I worked with</h2>
      <div className="marquee">
        <div className="marquee-track">
          <List />
          <List hidden />
        </div>
      </div>
    </section>
  );
}
