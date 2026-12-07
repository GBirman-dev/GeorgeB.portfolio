// Image sizes + alt text carried over from the old case pages; problem blurbs too.
export const imageMeta: Record<string, { w: number; h: number; alt: string }> = {
  "/assets/project-onlycandidate/onlycandidate-home.webp": {
    "w": 1440,
    "h": 785,
    "alt": "OnlyCandidate home page: headline, scored job match card and tailored CV preview"
  },
  "/assets/project-onlycandidate/onlycandidate-how-it-works.webp": {
    "w": 1440,
    "h": 1131,
    "alt": "OnlyCandidate how-it-works section: score listings, rewrite the CV, track replies"
  },
  "/assets/project-raw-idea/mobile-menu.webp": {
    "w": 952,
    "h": 1938,
    "alt": "Raw Idea mobile menu and navigation structure"
  },
  "/assets/project-raw-idea/about-business-materials.webp": {
    "w": 2000,
    "h": 1335,
    "alt": "Raw Idea business materials and brand positioning"
  },
  "/assets/project-raw-idea/about-tech-rawidea-revolutionary-industry.webp": {
    "w": 1600,
    "h": 1231,
    "alt": "Raw Idea technology and revolutionary industry approach"
  },
  "/assets/project-raw-idea/error-secondary-pages-rawidea.webp": {
    "w": 1600,
    "h": 1067,
    "alt": "Raw Idea secondary pages and error states"
  },
  "/assets/project-raw-idea/poster-marketing-advertisement.webp": {
    "w": 2000,
    "h": 1333,
    "alt": "Raw Idea marketing poster and advertisement"
  },
  "/assets/project-raw-idea/mobile-what-business-does.webp": {
    "w": 952,
    "h": 1938,
    "alt": "Raw Idea mobile experience - what the business does"
  },
  "/assets/project-raw-idea/Laptop-showcase-rawidea.webp": {
    "w": 1600,
    "h": 1066,
    "alt": "Raw Idea - Laptop showcase of the brand platform"
  },
  "/assets/project-raw-idea/intro-rawidea-project.webp": {
    "w": 1600,
    "h": 1066,
    "alt": "Raw Idea - Brand identity and digital foundation"
  },
  "/assets/project-hestiva-platforms/timeless-design-modern-young-professionals-free.webp": {
    "w": 1600,
    "h": 2000,
    "alt": "Hestiva - Modern design for young professionals"
  },
  "/assets/project-hestiva-platforms/agents-hestiva-accessible.webp": {
    "w": 1600,
    "h": 1066,
    "alt": "Hestiva agents accessibility interface"
  },
  "/assets/project-hestiva-platforms/onboarding-partners-scaling-hestiva.webp": {
    "w": 2000,
    "h": 857,
    "alt": "Onboarding partners and scaling Hestiva"
  },
  "/assets/project-hestiva-platforms/Facebook-intro-hestiva-platforms.webp": {
    "w": 1600,
    "h": 1103,
    "alt": "Hestiva Platforms - Facebook community introduction"
  },
  "/assets/project-hestiva-platforms/Old-new-side-by-side.webp": {
    "w": 1400,
    "h": 933,
    "alt": "Old versus new design comparison"
  },
  "/assets/project-hestiva-platforms/Social-media-introduction-traffic.webp": {
    "w": 1000,
    "h": 694,
    "alt": "Social media and traffic growth"
  },
  "/assets/project-hestiva-platforms/mobile-first-rent-search.webp": {
    "w": 1333,
    "h": 2000,
    "alt": "Mobile-first rent search interface"
  },
  "/assets/project-hestiva-platforms/tenants-search-rent-benelux.webp": {
    "w": 1000,
    "h": 1000,
    "alt": "Tenant search and rent flow for Benelux market"
  },
  "/assets/project-tanaruz-boats/old-app-configurator.webp": {
    "w": 2000,
    "h": 1393,
    "alt": "Old configurator vs new configurator comparison"
  },
  "/assets/project-tanaruz-boats/Website-mobile-first.webp": {
    "w": 1600,
    "h": 1068,
    "alt": "Tanaruz mobile-first website design"
  },
  "/assets/project-tanaruz-boats/Old-new-changes-UI.webp": {
    "w": 2000,
    "h": 1335,
    "alt": "Old versus new UI comparison"
  },
  "/assets/project-tanaruz-boats/intro-tanaruz-boats-combo.webp": {
    "w": 2000,
    "h": 1333,
    "alt": "Tanaruz Boats - Premium 3D-printed electric boats"
  },
  "/assets/project-tanaruz-boats/intro-application-configurator.webp": {
    "w": 1600,
    "h": 1048,
    "alt": "Introduction to the configurator application"
  },
  "/assets/project-tanaruz-boats/desktop-promotion-app.webp": {
    "w": 1600,
    "h": 1066,
    "alt": "Tanaruz desktop promotion application"
  },
  "/assets/project-tanaruz-boats/new-ui-ios-app-tanaruz.webp": {
    "w": 970,
    "h": 710,
    "alt": "Tanaruz - New iOS app UI design"
  },
  "/assets/project-tanaruz-boats/configurator-app-tanaruz.webp": {
    "w": 1426,
    "h": 956,
    "alt": "Tanaruz configurator app redesign"
  }
};

export const thumbSize: Record<string, [number, number]> = {
  "/assets/project-onlycandidate/onlycandidate-thumbnail.webp": [900, 715],
  "/assets/project-thumbnails/Raw-idea-project-thumbnail.webp": [
    1400,
    1130
  ],
  "/assets/project-thumbnails/hestiva-platforms-project-thumbnail.webp": [
    1400,
    1127
  ],
  "/assets/project-thumbnails/Tanaruz-boats-project-thumbnail.webp": [
    1400,
    823
  ]
};

export const problems: Record<string, { title: string; text: string }> = {
  "hestiva-platforms": {
    title: "Ambitious scope, unstable foundation",
    text: "As the platform grew, its direction became scattered. Many business goals ran at once, which left a complicated product with no clear focus and little consistency.",
  },
  "tanaruz-boats": {
    title: "Innovative product, unclear digital experience",
    text: "The boat itself was groundbreaking, but the website and app did not show buyers its value, quality or innovation.",
  },
  "raw-idea": {
    title: "One brand, multiple directions, no clarity",
    text: "As the business grew, mixed messages and unclear positioning made it hard to explain what the company does or agree on one direction.",
  },
};
