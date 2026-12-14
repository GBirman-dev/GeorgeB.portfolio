export type Case = {
  slug: string;
  title: string;
  oneLiner: string;
  role: string;
  year: string;
  team: string;
  thumbnail: string;
  images: string[];
  whatItIs: string;
  howIMadeIt: string;
  decisions: string[];
  conclusion: string;
  learned: string[];
  outcome: string;
  result?: string;
};

const H = "/assets/project-hestiva-platforms/";
const T = "/assets/project-tanaruz-boats/";
const R = "/assets/project-raw-idea/";
const O = "/assets/project-onlycandidate/";

export const cases: Case[] = [
  {
    slug: "onlycandidate",
    title: "OnlyCandidate",
    oneLiner: "A job-search dashboard: track every application, tailor every resume, prepare for every interview.",
    role: "Founder",
    year: "2026 – present",
    team: "Solo",
    thumbnail: O + "onlycandidate-thumbnail.webp",
    images: [O + "onlycandidate-home.webp", O + "onlycandidate-how-it-works.webp"],
    whatItIs:
      "A candidate dashboard with a job tracker, a resume vault, a match score that explains itself, and a Prep Studio that turns notes and printouts into practice cards. A Chrome extension captures job descriptions from any page.",
    howIMadeIt:
      "I merged two earlier tools, a job tracker and a camera scanner, into one product that shares one set of data. It runs on a Python backend and a React web app. Without an AI key it falls back to a simple keyword matcher. I built it alone.",
    decisions: [
      "One product, not two tools glued together: merge the data first, then the screens.",
      "Every score explains itself: skills that match, requirements that are missing, keyword fit and seniority fit.",
      "Usage limits are enforced on the server, not only in the app.",
    ],
    conclusion:
      "A calm, precise alternative to generic AI job-search tools. Live at onlycandidate.com and free to use.",
    learned: [
      "A premium product is a disciplined one: clear and precise over loud and busy.",
      "Trust is built in from the start: few browser permissions, clear consent, easy deletion.",
    ],
    outcome: "Live at onlycandidate.com, free for everyone. Scores listings, rewrites the CV, tracks replies. Born from my own search: 47 applications sent, 2 human replies, nine same-worded rejections.",
    result: "Built from my own search: 47 applications sent, 2 human replies.",
  },
  {
    slug: "hestiva-platforms",
    title: "Hestiva Platforms",
    oneLiner: "From a Facebook community to a rental platform for the Benelux market.",
    role: "Technical Product Owner",
    year: "Feb 2025 to present",
    team: "",
    thumbnail: "/assets/project-thumbnails/hestiva-platforms-project-thumbnail.webp",
    images: [
      H + "Facebook-intro-hestiva-platforms.webp",
      H + "mobile-first-rent-search.webp",
      H + "tenants-search-rent-benelux.webp",
      H + "agents-hestiva-accessible.webp",
      H + "Old-new-side-by-side.webp",
      H + "Social-media-introduction-traffic.webp",
      H + "onboarding-partners-scaling-hestiva.webp",
      H + "timeless-design-modern-young-professionals-free.webp",
    ],
    whatItIs:
      "Hestiva began as a Facebook-driven community in 2019 and grew into a platform for the Dutch real estate market, now focused on rentals in the Benelux.",
    howIMadeIt:
      "In February 2025 I became Technical Product Owner and led version 3, built to grow and stay simple to run. I tested changes to the paid sign-up screen (the paywall) side by side, which raised paid conversion and cut drop-off.",
    decisions: [
      "Narrowed an overloaded scope to rental listings in the Benelux market.",
      "Free access for renters and landlords, with a paid premium plan to earn revenue.",
      "Closed partnerships with HousingAnywhere and Kamernet for steady revenue and visitors ready to rent.",
    ],
    conclusion:
      "Hestiva moved from a community experiment to a platform with measurable growth and a clear place in the market.",
    learned: [
      "Ownership means saying no: focus beat covering listings, investments, rentals and services at once.",
      "A community turns into users when the main steps are simple and automated.",
    ],
    outcome: "Grew the platform from 10k to 18k active users in a year; +45% paid conversion and 25% less drop-off from paywall tests; version 3 shipped",
    result: "+45% paid conversion, 25% less drop-off, 10k to 18k active users in a year.",
  },
  {
    slug: "tanaruz-boats",
    title: "Tanaruz Boats",
    oneLiner: "A digital experience for fully 3D-printed electric boats.",
    role: "UX/UI Designer (freelance)",
    year: "Oct 2021 – Jun 2022",
    team: "Marine engineers and developers",
    thumbnail: "/assets/project-thumbnails/Tanaruz-boats-project-thumbnail.webp",
    images: [
      T + "intro-tanaruz-boats-combo.webp",
      T + "Website-mobile-first.webp",
      T + "Old-new-changes-UI.webp",
      T + "intro-application-configurator.webp",
      T + "old-app-configurator.webp",
      T + "configurator-app-tanaruz.webp",
      T + "new-ui-ios-app-tanaruz.webp",
      T + "desktop-promotion-app.webp",
    ],
    whatItIs:
      "Tanaruz makes fully 3D-printed electric boats. I redesigned its website, iPhone app and boat builder so the digital experience matched the product.",
    howIMadeIt:
      "I worked on Tanaruz as a freelance UX/UI Designer, partnering with marine engineers and developers on how to explain complex boat options, and delivered clearly documented designs ready for developers.",
    decisions: [
      "Replaced a one-screen boat builder with a step-by-step journey.",
      "Presented the product as premium, sustainable and design-led.",
      "Gave developers clear flows and documentation so fewer questions came back.",
    ],
    conclusion:
      "The website, app and configurator now explain the boat and its options clearly, from first look to a confirmed in-app purchase.",
    learned: [
      "A complex product sells when the digital experience explains its value before purchase.",
      "Design for delivery: covering unusual cases and writing things down speeds developers up more than polish does.",
    ],
    result: "Designed the website, iOS app and boat configurator for 3D-printed electric boats.",
    outcome: "",
  },
  {
    slug: "raw-idea",
    title: "Raw Idea",
    oneLiner: "Brand identity and digital foundation for a next-generation innovation brand.",
    role: "Product Lead / Design Lead / Marketing Support, LeadMind Agency",
    year: "2024",
    team: "Marine engineers and CAD/3D-printing specialists",
    thumbnail: "/assets/project-thumbnails/Raw-idea-project-thumbnail.webp",
    images: [
      R + "intro-rawidea-project.webp",
      R + "Laptop-showcase-rawidea.webp",
      R + "mobile-what-business-does.webp",
      R + "about-business-materials.webp",
      R + "about-tech-rawidea-revolutionary-industry.webp",
      R + "error-secondary-pages-rawidea.webp",
      R + "mobile-menu.webp",
      R + "poster-marketing-advertisement.webp",
    ],
    whatItIs:
      "Raw Idea is a separate parent brand for innovation and materials, split from Tanaruz Boats. I built its identity, website and design foundation.",
    howIMadeIt:
      "I advocated early for splitting the businesses; Raw Idea became the parent brand in 2024. Working at LeadMind Agency with marine engineers and CAD/3D-printing specialists, I led product and design, ran workshops with the people involved and delivered designs and documentation ready for developers.",
    decisions: [
      "Positioned Raw Idea as the parent brand, separate from Tanaruz's product focus.",
      "A modern, minimal identity with one narrative across website and materials.",
      "Reusable parts and a flexible structure for future products and an online shop.",
    ],
    conclusion:
      "Raw Idea went from an idea to a clear brand with a digital base for future products.",
    learned: [
      "Mixed messages slow decisions; clear positioning has to come before design.",
      "Workshops get everyone on the same page faster than design reviews alone.",
    ],
    result: "Built the brand identity, website and design foundation.",
    outcome: "",
  },
];

export const award = {
  name: "Active+",
  title: "Winner of the Sogeti ProjectB Challenge",
  role: "Team member, designed the accessible concept (WCAG)",
  date: "June 2020",
  url: "https://www.computable.nl/2020/06/17/haagse-studenten-winnen-zorginnovatiewedstrijd/",
};

export const about = {
  title: "About",
  // Story arc: designer -> product lead -> product owner. Headline numbers live in the hero and cards; don't repeat them here.
  summary: [
    "Eight years in design and four in product taught me to start with what users actually do, not what the roadmap assumes.",
    "At LeadMind Agency I grew from designing screens to leading product: six projects in 12 months across four sectors, including investor journeys built to Dutch financial regulator (AFM) rules.",
    "Since 2025 I've owned the product at Hestiva, taking an unfinished rental platform to paying users. I prototype fast, often with AI tools, so engineering time goes only to ideas that have earned it.",
    "Open to full-time and contract roles: in person or hybrid in Switzerland, or remote.",
  ],
};

export const experience = [
  {
    company: "Hestiva Platforms B.V.",
    role: "Technical Product Owner",
    period: "Feb 2025 – Present",
    highlights: [
      "Grew active users from 10,000 to 18,000 in a year.",
      "Closed partnerships with HousingAnywhere and Kamernet for steady revenue and ready-to-rent visitors.",
    ],
  },
  {
    company: "LeadMind Agency",
    role: "Senior Product Designer (Product Lead)",
    period: "Feb 2024 – Jan 2025",
    highlights: [
      "Led a team of three (product, design, engineering) across four products at the same time.",
      "Grew the design team from 4 to 11.",
      "Figma designs built on Tailwind guidelines, plus a backlog kept current with every change, made handoff to developers 30% smoother.",
    ],
  },
  {
    company: "LeadMind Agency",
    role: "Product Designer",
    period: "Jul 2022 – Jan 2024",
    highlights: [
      "First design hire at the agency.",
      "Designed campaigns that helped property investment brands raise €25M+.",
    ],
  },
];
