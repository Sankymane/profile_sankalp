export interface HeroCase {
  id: string;
  title: string;
  ticketRows: [string, string, string];
  keyLabel: string;
  description: string;
  liveUrl: string;
  accentLabel: string;
  stack: string[];
  previewGradient: string;
}

export const HERO_CASES: HeroCase[] = [
  {
    id: "sih-2026",
    title: "SIH 2026",
    ticketRows: ["INTERNAL HACKATHON", "SHORTLISTED PROJECT", "2026"],
    keyLabel: "// sih 2026",
    description:
      "— an internal Smart India Hackathon shortlisted build engineered for real-world impact under tight deadlines.",
    liveUrl: "https://sih-appar.vercel.app/",
    accentLabel: "Smart India Hackathon • Finalist Build",
    stack: ["Next.js", "TypeScript", "Hackathon"],
    previewGradient: "from-[#0b2f20] via-[#101c17] to-[#08080A]",
  },
  {
    id: "credit-green",
    title: "CREDIT GREEN",
    ticketRows: ["FINTECH WEB APP", "FULL-STACK", "2026"],
    keyLabel: "// credit green",
    description:
      "— a clean financial platform blending smart credit insights with modern, responsive interface design.",
    liveUrl: "https://credit-green.vercel.app/",
    accentLabel: "Green Credit & Financial Analytics",
    stack: ["FinTech", "React", "Analytics"],
    previewGradient: "from-[#0e3726] via-[#0b1f18] to-[#08080A]",
  },
  {
    id: "loanwise",
    title: "LOANWISE",
    ticketRows: ["FINANCE TOOL", "LENDING & ANALYTICS", "2025"],
    keyLabel: "// loanwise",
    description:
      "— an interactive lending and loan-planning experience built to simplify complex financial decisions.",
    liveUrl: "https://sankymane.github.io/loanwise/",
    accentLabel: "Amortization & Borrower Strategy",
    stack: ["Finance Modeling", "UI/UX", "Web"],
    previewGradient: "from-[#123d2a] via-[#101815] to-[#08080A]",
  },
  {
    id: "quest-it",
    title: "QUEST IT",
    ticketRows: ["VESIT COUNCIL", "GENESIS 2.0 & EVENTS", "2026"],
    keyLabel: "// quest it",
    description:
      "— designed the Genesis 2.0 sponsorship showcase, overhauled mobile layouts, and crafted SIH event banners.",
    liveUrl: "https://questit.vesit.ves.ac.in/genesis-cour2/",
    accentLabel: "VESIT Technical Council Engineering",
    stack: ["Genesis 2.0", "Responsive UI", "SIH Banners"],
    previewGradient: "from-[#163f2c] via-[#121614] to-[#08080A]",
  },
];

export const HERO_IDENTITY = {
  wordmark: "SANKALP",
  script: "what makes me",
  lanyard: {
    headerLeft: "SANKALP",
    headerRight: "CARD",
    year: "2026",
    role: "DEVELOPER // CREATOR",
    photoSrc: "/media/sankalp-lanyard.jpg",
    rows: [
      { label: "NAME", value: "SANKALP MANE" },
      { label: "FOCUS", value: "DEV • FINANCE • TECH" },
      { label: "COUNCIL", value: "QUEST IT (VESIT)" },
      { label: "PROFILES", value: "LEETCODE / TUF" },
    ],
  },
  navTags: {
    topLeft1: "my world",
    topLeft2: "projects",
    topRight1: "about me",
    topRight2: "connect",
  },
  scrollHint: "SCROLL INTO THE WORK",
};

