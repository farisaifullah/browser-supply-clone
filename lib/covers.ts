export type Palette = {
  bg: string;
  surface: string;
  fg: string;
  muted: string;
  accent: string;
  accent2: string;
};
export type Copy = {
  eyebrow: string;
  h1: [string, string];
  cta1: string;
  cta2: string;
  feat: string;
  stats: [string, string][];
  quote: string;
  ctaH: string;
};
export type Theme = { palette: Palette; copy: Copy };

const P = {
  darkViolet: {
    bg: "#0c0a12",
    surface: "#16121f",
    fg: "#f1eef8",
    muted: "#6b6478",
    accent: "#8b5cf6",
    accent2: "#b794ff",
  },
  lightWarm: {
    bg: "#f4f1ea",
    surface: "#ffffff",
    fg: "#1c1a17",
    muted: "#b7b0a4",
    accent: "#c2622e",
    accent2: "#e0a06a",
  },
  darkBlue: {
    bg: "#0b0d12",
    surface: "#141821",
    fg: "#eef1f6",
    muted: "#5b6472",
    accent: "#4f7cff",
    accent2: "#7aa0ff",
  },
  darkRose: {
    bg: "#120a0e",
    surface: "#1d1218",
    fg: "#f7eef2",
    muted: "#7a6470",
    accent: "#ec4899",
    accent2: "#ff8fc4",
  },
  lightViolet: {
    bg: "#f1edfb",
    surface: "#ffffff",
    fg: "#1d1730",
    muted: "#a99fc4",
    accent: "#6d4bf0",
    accent2: "#a78bfa",
  },
  lightCool: {
    bg: "#eef1f5",
    surface: "#ffffff",
    fg: "#16202b",
    muted: "#9aa6b2",
    accent: "#0e7490",
    accent2: "#38bdf8",
  },
  darkAmber: {
    bg: "#100c08",
    surface: "#1b150d",
    fg: "#f6efe2",
    muted: "#7c6f59",
    accent: "#f59e0b",
    accent2: "#ffce6b",
  },
} satisfies Record<string, Palette>;

const C = {
  saas: {
    eyebrow: "AI PLATFORM",
    h1: ["Ship faster with", "intelligent tools."],
    cta1: "Start free",
    cta2: "Book demo",
    feat: "Everything you need to scale",
    stats: [
      ["10x", "faster"],
      ["99.9%", "uptime"],
      ["4.9/5", "rating"],
    ],
    quote: "“Cut our build time in half.”",
    ctaH: "Ready to get started?",
  },
  yoga: {
    eyebrow: "STUDIO",
    h1: ["Breathe, move,", "and restore."],
    cta1: "Book a class",
    cta2: "Schedule",
    feat: "Classes for every body",
    stats: [
      ["12", "weekly"],
      ["800+", "members"],
      ["5/5", "reviews"],
    ],
    quote: "“I leave every class lighter.”",
    ctaH: "Begin your practice",
  },
  agency: {
    eyebrow: "GROWTH AGENCY",
    h1: ["We scale brands", "that convert."],
    cta1: "Case studies",
    cta2: "Proposal",
    feat: "Full-funnel performance",
    stats: [
      ["3.2x", "ROAS"],
      ["$2.5M", "managed"],
      ["90%", "retention"],
    ],
    quote: "“Our pipeline doubled.”",
    ctaH: "Let’s talk growth",
  },
  portfolio: {
    eyebrow: "PHOTOGRAPHY",
    h1: ["Stories told in", "light & shadow."],
    cta1: "View gallery",
    cta2: "Enquire",
    feat: "Selected recent work",
    stats: [
      ["8yrs", "exp"],
      ["240", "shoots"],
      ["30", "awards"],
    ],
    quote: "“Every frame intentional.”",
    ctaH: "Book a session",
  },
  course: {
    eyebrow: "ONLINE COURSE",
    h1: ["Learn the skill", "that pays you."],
    cta1: "Enroll now",
    cta2: "Curriculum",
    feat: "What you’ll master",
    stats: [
      ["6h", "video"],
      ["24", "lessons"],
      ["4.8/5", "rating"],
    ],
    quote: "“Worth every minute.”",
    ctaH: "Start learning today",
  },
  realestate: {
    eyebrow: "REAL ESTATE",
    h1: ["Luxury living,", "redefined."],
    cta1: "Browse listings",
    cta2: "Book a tour",
    feat: "Featured properties",
    stats: [
      ["120", "homes"],
      ["15", "cities"],
      ["98%", "sold"],
    ],
    quote: "“Found our dream home.”",
    ctaH: "Find your place",
  },
  fitness: {
    eyebrow: "PERSONAL TRAINING",
    h1: ["Train smarter,", "feel stronger."],
    cta1: "Start program",
    cta2: "Free consult",
    feat: "Programs that adapt to you",
    stats: [
      ["12wk", "plans"],
      ["5k", "clients"],
      ["4.9/5", "rating"],
    ],
    quote: "“Strongest I’ve ever been.”",
    ctaH: "Transform today",
  },
} satisfies Record<string, Copy>;

type Kind = keyof typeof C;
const THEMES: Record<Kind, Theme> = {
  saas: { palette: P.darkViolet, copy: C.saas },
  yoga: { palette: P.lightWarm, copy: C.yoga },
  agency: { palette: P.darkBlue, copy: C.agency },
  portfolio: { palette: P.darkRose, copy: C.portfolio },
  course: { palette: P.lightViolet, copy: C.course },
  realestate: { palette: P.lightCool, copy: C.realestate },
  fitness: { palette: P.darkAmber, copy: C.fitness },
};

const NAME: Record<string, Kind> = {
  Selene: "saas",
  Zenna: "yoga",
  Traction: "agency",
  Cora: "agency",
  Meraas: "realestate",
  Editr: "portfolio",
  Reformr: "fitness",
  Monetize: "course",
  Influence: "agency",
  EverAfterLens: "portfolio",
  "Pro Shot": "portfolio",
  ProShot: "portfolio",
  Advertise: "agency",
  Funnelz: "agency",
  Agentik: "saas",
  Subscription: "saas",
  Partnr: "agency",
  Talentify: "saas",
  DesignZap: "agency",
  "Caleb.design": "portfolio",
  Digitalize: "course",
  Logofolio: "portfolio",
};
const VARIANT: Record<string, Kind> = {
  insight: "saas",
  yoga: "yoga",
  smma: "agency",
  tech: "saas",
  creator: "portfolio",
  convert: "agency",
  fitness: "fitness",
  saas: "saas",
};

export function getTheme(name?: string, variant?: string): Theme {
  const kind = (name && NAME[name]) || (variant && VARIANT[variant]) || "saas";
  return THEMES[kind];
}
