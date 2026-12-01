export type ChapterNavItem = {
  id: string;
  label: string;
  shortLabel: string;
  group: "Identity" | "Sports & Speed" | "Mind & Stage" | "Projects" | "Academics";
};

export const SITE_META = {
  title: "What Makes Me Sankalp",
  subtitle: "Sankalp Mane — Builder, Strategist, Racer & Speaker",
  tagline:
    "Obsidian focus, crimson drive. An interactive editorial portfolio chronicling the code, sports, machines, finance, and stories that make me Sankalp.",
  heroCutout: "/media/hero-cutout.png",
  extraPhotos: {
    laptop: "/media/sankalp-laptop.jpg",
    neon: "/media/sankalp-neon.jpg",
    aquarium: "/media/sankalp-aquarium.jpg",
  },
};

export const CHAPTER_NAV: ChapterNavItem[] = [
  { id: "hero", label: "Identity", shortLabel: "Identity", group: "Identity" },
  { id: "cricket", label: "Cricket", shortLabel: "Cricket", group: "Sports & Speed" },
  { id: "bikes", label: "Bikes", shortLabel: "Bikes", group: "Sports & Speed" },
  { id: "cars", label: "Cars", shortLabel: "Cars", group: "Sports & Speed" },
  { id: "speaking", label: "Public Speaking", shortLabel: "Speaking", group: "Mind & Stage" },
  { id: "symbiote", label: "Dark Spider-Man", shortLabel: "Symbiote", group: "Identity" },
  { id: "chess", label: "Chess", shortLabel: "Chess", group: "Mind & Stage" },
  { id: "physics-maths", label: "Physics & Maths", shortLabel: "Physics & Maths", group: "Academics" },
  { id: "finance", label: "Finance", shortLabel: "Finance", group: "Mind & Stage" },
  { id: "culture", label: "Culture & Inspiration", shortLabel: "Culture", group: "Identity" },
  { id: "projects", label: "Projects & Quest IT", shortLabel: "Projects", group: "Projects" },
  { id: "academics", label: "Coding & Academics", shortLabel: "Academics", group: "Academics" },
];

export const HERO_WIDGETS = {
  statusBadge: "VESIT • B.E. IT • BUILDER",
  highlights: [
    {
      label: "SIH 2026 Shortlisted",
      detail: "Internal Hackathon Finalist",
      href: "#projects",
      accent: "crimson" as const,
    },
    {
      label: "Quest IT",
      detail: "Genesis 2.0 & Events Overhaul",
      href: "#quest-it",
      accent: "silver" as const,
    },
    {
      label: "LeetCode & TUF",
      detail: "DSA & Problem Solving",
      href: "#coding-profiles",
      accent: "crimson" as const,
    },
    {
      label: "GitHub / LinkedIn",
      detail: "Code & Network",
      href: "#coding-profiles",
      accent: "silver" as const,
    },
  ],
  quickStats: [
    { label: "Core Stack", value: "Next.js • TS • FinTech" },
    { label: "Discipline", value: "Cricket • Chess • DSA" },
    { label: "Throttle", value: "2 Wheels & Dual-Clutch" },
  ],
};

export const CRICKET_CONTENT = {
  id: "cricket",
  chapterNumber: "01",
  category: "Sports & Composure",
  headline: "Facing the New Ball",
  tagline: "Composure, timing, and reading the game one delivery at a time.",
  videoSrc: "/media/cricket.mp4",
  endImageSrc: "/media/cricket-end.jpg",
  endImageAlt: "Sankalp batting in whites during net practice",
  paragraphs: [
    "Cricket isn't just a weekend sport for me—it's the place where I learned how to stay calm when everything around me is loud. Stepping out to open the innings against a shiny new ball demands complete presence of mind: you watch the bowler's wrist, judge the length in a fraction of a second, and trust your footwork before the ball even pitches.",
    "Over the years—whether grinding through net sessions or playing competitive matches on classic Mumbai grounds—cricket taught me how to build something patiently. You don't win a match in one flashy shot; you respect the good deliveries, rotate the strike, and punish the loose ones when the bowler blinks.",
    "Whether I'm at the crease, standing behind the stumps keeping wicket, or rolling my arm over with off-spin to break a partnership, the game keeps me sharp. That same temperament carries straight into how I code, compete in hackathons, and handle high-pressure deadlines.",
  ],
};

export const BIKES_CONTENT = {
  id: "bikes",
  chapterNumber: "02",
  category: "Machine & Adrenaline",
  headline: "Two Wheels & Open Wind",
  tagline: "Pure mechanical connection and unfiltered adrenaline.",
  videoSrc: "/media/bike.mp4",
  paragraphs: [
    "There is nothing quite like the raw thrill of a motorcycle on an open stretch of road. The moment you twist the throttle and feel the rush of wind against your chest, every distraction fades out—it's just you, the machine, the road ahead, and the rhythm of shifting gears.",
    "I love bikes for the honesty of the experience. There's no screen or barrier separating you from the environment; you lean into every corner, read the surface beneath the tires, and feel the engine respond instantly to every tiny input.",
    "From city rides to exploring adventure and dual-sport machines built to handle anything Indian roads throw at them, riding is my favorite way to reset my head and chase that feeling of total freedom.",
  ],
};

export const CARS_CONTENT = {
  id: "cars",
  chapterNumber: "03",
  category: "Engineering & Motion",
  headline: "Built for the Drive",
  tagline: "Engineering precision, smooth shifts, and late-night city cruises.",
  videoSrc: "/media/car.mp4",
  paragraphs: [
    "My fascination with cars goes way deeper than just how they look—I care about what's happening under the hood. From how an internal combustion engine delivers torque to the difference between a crisp dual-clutch transmission and a smooth torque converter in bumper-to-bumper traffic, I love understanding the engineering that makes a car feel alive.",
    "A great car is a balance of performance, safety, and everyday usability. I enjoy digging into specs, comparing chassis dynamics, and figuring out which machines are genuinely engineered to last a decade without losing their edge.",
    "And when the city finally quiets down at night, there's nothing better than getting behind the wheel, turning up the music, and enjoying a clean, uninterrupted drive.",
  ],
};

export const SPEAKING_CONTENT = {
  id: "speaking",
  chapterNumber: "04",
  category: "Mind & Stage",
  headline: "Owning the Room",
  tagline: "Turning complex ideas into stories people actually remember.",
  videoSrc: "/media/speaking.mp4",
  paragraphs: [
    "Stepping up to a microphone with a room full of people waiting to hear what you have to say is a rush of its own. Public speaking taught me that having a great idea is only half the battle—the real impact happens when you can explain it with clarity, energy, and conviction.",
    "Whether I'm pitching a hackathon prototype to judges, conducting technical workshops, or leading sessions with my college council, I focus on cutting through the jargon and connecting directly with the audience.",
    "Every time I take the stage, the goal is simple: hold their attention from the first sentence and leave them thinking long after the talk is over.",
  ],
};

export const SYMBIOTE_CONTENT = {
  id: "symbiote",
  chapterNumber: "05",
  category: "Identity & Aesthetic",
  headline: "The Symbiote Edge",
  tagline: "Gritty, relentless, and unapologetically bold.",
  imageSrc: "/media/sankalp-neon.jpg",
  imageAlt: "Sankalp standing beside a crimson neon triangle installation",
  paragraphs: [
    "I've always gravitated toward the darker, symbiote-era Spider-Man aesthetic—sharp contrasts, deep shadows, and raw intensity. It's not about losing control; it's about embracing the grit and resilience it takes to keep pushing when the odds are stacked against you.",
    "That duality—staying grounded while carrying an unstoppable drive—is the exact energy behind the look and feel of this entire portfolio.",
  ],
};

export const CHESS_CONTENT = {
  id: "chess",
  chapterNumber: "06",
  category: "Strategy & Foresight",
  headline: "Sixty-Four Squares",
  tagline: "Pattern recognition, patience, and calculated aggression.",
  paragraphs: [
    "Chess is my favorite mental gym. Every move has a consequence, and every quiet position hides a tactical trap waiting to be sprung if you look deep enough.",
    "It trains the exact mindset I rely on in software engineering and finance: stay two steps ahead, defend solidly when you're under pressure, and strike decisively the moment an opening appears.",
  ],
};

export const PHYSICS_MATHS_CONTENT = {
  id: "physics-maths",
  chapterNumber: "07",
  category: "First Principles",
  headline: "First Principles",
  tagline: "The language behind how machines, code, and markets actually work.",
  imageSrc: "/media/sankalp-laptop.jpg",
  imageAlt: "Sankalp working on a laptop during a technical session",
  physics: {
    title: "Physics",
    copy: "Physics is how I make sense of the physical world—from forces, motion, and thermodynamics to understanding why an engine or a swinging cricket ball behaves the exact way it does.",
  },
  maths: {
    title: "Maths",
    copy: "Maths is the engine underneath it all. Clean logic, structured proofs, and pattern recognition form the backbone of every algorithm I write, every system I architect, and every quantitative problem I break down.",
  },
};

export const FINANCE_CONTENT = {
  id: "finance",
  chapterNumber: "08",
  category: "Markets & Credit",
  headline: "Capital, Risk & Compounding",
  tagline: "Where analytical thinking meets the real-world economy.",
  paragraphs: [
    "I'm deeply drawn to how markets, credit systems, and long-term compounding shape the world. Finance isn't just numbers on a spreadsheet—it's human psychology, risk management, and strategy playing out in real time.",
    "Combining software engineering with financial thinking is a space I'm actively building in, from credit and lending tools to deeper market research and valuation.",
  ],
};

export const CULTURE_CONTENT = {
  id: "culture",
  chapterNumber: "09",
  category: "Culture & Inspiration",
  headline: "Frames, Soundtracks & Worlds",
  tagline: "Cinema, competitive systems, late-night playlists, and anime storytelling.",
  imageSrc: "/media/sankalp-aquarium.jpg",
  imageAlt: "Sankalp at an aquarium surrounded by deep ocean blues",
  items: [
    {
      key: "movies",
      title: "Movies",
      tag: "Cinematography",
      copy: "I'm drawn to sharp cinematography, layered plots, and films that respect the audience's intelligence—the kind of stories you're still dissecting hours after the credits roll.",
    },
    {
      key: "games",
      title: "Games",
      tag: "Reflex & Strategy",
      copy: "Gaming is where fast reflexes, tactical thinking, and immersive world-building collide. Whether it's a competitive match or a story-driven campaign, I love systems that reward skill and strategy.",
    },
    {
      key: "songs",
      title: "Songs",
      tag: "Sonic Fuel",
      copy: "Music is the constant soundtrack behind everything I do—locking in during late-night coding sprints, pushing through workouts, or setting the mood on a long drive.",
    },
    {
      key: "anime",
      title: "Anime",
      tag: "Visual Extremes",
      copy: "Anime pushes storytelling and visual design to extremes that live-action rarely touches. Psychological depth, high-stakes rivalries, and bold visual aesthetics directly inspire how I design websites and think about creative projects.",
    },
  ],
};

export const PROJECTS_CONTENT = {
  id: "projects",
  chapterNumber: "10",
  category: "Shipped Builds & Quest IT",
  headline: "Built Under Pressure",
  tagline: "Hackathon prototypes, financial products, and council web engineering.",
  featured: [
    {
      title: "SIH 2026 Internal Hackathon Shortlisted",
      badge: "SIH 2026 • Shortlisted",
      description:
        "Selected at the Smart India Hackathon 2026 internal round—engineered rapidly under strict hackathon constraints with a focus on real-world operational impact.",
      href: "https://sih-appar.vercel.app/",
      theme: "sih" as const,
      tech: ["Next.js", "Hackathon", "Full Stack"],
    },
    {
      title: "Credit Green",
      badge: "FinTech • Live",
      description:
        "A modern credit and sustainability-focused financial web platform designed for clean risk visibility, credit literacy, and green financial workflows.",
      href: "https://credit-green.vercel.app/",
      theme: "credit" as const,
      tech: ["Credit Tech", "React", "Analytics"],
    },
    {
      title: "LoanWise",
      badge: "Lending • Live",
      description:
        "Interactive loan planning, amortization, and borrowing clarity tool helping borrowers evaluate interest, tenure, and repayment strategy.",
      href: "https://sankymane.github.io/loanwise/",
      theme: "loan" as const,
      tech: ["Finance Modeling", "UI/UX", "Web"],
    },
  ],
  questIt: [
    {
      title: "Genesis 2.0 — Sponsorship Section",
      role: "Design & Frontend Engineering",
      description:
        "Designed and built the flagship sponsorship showcase for Quest IT's Genesis 2.0 event—crafted for partner visibility and crisp responsiveness.",
      href: "https://questit.vesit.ves.ac.in/genesis-cour2/",
    },
    {
      title: "Quest IT Events Page",
      role: "Mobile Overhaul & SIH Banners",
      description:
        "Overhauled mobile responsiveness across the events hub and designed/implemented custom SIH event section banners.",
      href: "https://questit.vesit.ves.ac.in/events/",
    },
  ],
};

export const ACADEMICS_AND_PROFILES = {
  id: "academics",
  chapterNumber: "11",
  category: "Credentials & Arenas",
  headline: "Code, Ranks & Milestones",
  tagline: "Consistent problem-solving online and academic grounding offline.",
  profiles: [
    {
      name: "LeetCode",
      handle: "@Sankalp_Mane",
      description: "Algorithms, data structures & daily problem-solving discipline.",
      href: "https://leetcode.com/u/Sankalp_Mane/",
      status: "Active",
    },
    {
      name: "TakeUforward (TUF)",
      handle: "@sankalp2008",
      description: "Structured DSA sheets, dynamic programming & graph mastery.",
      href: "https://takeuforward.org/profile/sankalp2008",
      status: "Active",
    },
    {
      name: "GitHub",
      handle: "[ADD_GITHUB_URL]",
      description: "Open-source builds, hackathon repos, and engineering experiments.",
      href: "[ADD_GITHUB_URL]",
      status: "Placeholder",
    },
    {
      name: "LinkedIn",
      handle: "[ADD_LINKEDIN_URL]",
      description: "Professional profile, Quest IT council work & milestones.",
      href: "[ADD_LINKEDIN_URL]",
      status: "Placeholder",
    },
  ],
  academics: [
    {
      milestone: "10th Grade",
      institution: "School Name (Update in data/content.ts)",
      score: "Score / Percentage (Placeholder)",
      year: "Year",
      note: "Strong foundation in Mathematics, Science, and competitive sports.",
    },
    {
      milestone: "12th Grade",
      institution: "Junior College Name (Update in data/content.ts)",
      score: "Score / Percentage (Placeholder)",
      year: "Year",
      note: "Focused on Physics, Chemistry, and Mathematics alongside entrance prep.",
    },
    {
      milestone: "JEE Milestone",
      institution: "Joint Entrance Examination",
      score: "Percentile / Rank (Placeholder)",
      year: "Year",
      note: "High-pressure analytical problem solving across Physics & Maths.",
    },
  ],
  vacCertificate: {
    title: "VAC Certificate",
    issuer: "Value Added Course — VESIT / Verified Credential",
    year: "2025 / 2026",
    summary:
      "Dedicated Value Added Course certification credential. Click to inspect the full certificate preview modal or drop your certificate PDF/image into public/media/vac-certificate.png.",
    previewImage: "/media/sankalp-laptop.jpg",
    assetSlotPath: "public/media/vac-certificate.pdf (or .png)",
  },
};

