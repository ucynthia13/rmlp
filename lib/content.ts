import type { MaroonFintechLandingProps, MflLink, MflStat, MflStatCard, MflWallet } from "./types"

type Props = MaroonFintechLandingProps

export const PALETTES = {
  maroon: {
    frame: "#b88691",
    paper: "#f0e5e6",
    ink: "#25191e",
    muted: "#927d84",
    brand: "#a96878",
    night: "#271a21",
    card: "#3b2832",
    cream: "#f5ebec",
    device: "#a6b3a5",
    glow: "#e6b5ad",
    satin: ["#21171d", "#785463", "#f1dfe2"] as [string, string, string],
  },
  forest: {
    frame: "#2f4436",
    paper: "#e5e4da",
    ink: "#141a16",
    muted: "#7f857b",
    brand: "#2f5640",
    night: "#121d17",
    card: "#1c2c22",
    cream: "#ecebe1",
    device: "#c9b79a",
    glow: "#ffd98a",
    satin: ["#0d1712", "#4f6b4f", "#e6e4c8"] as [string, string, string],
  },
  midnight: {
    frame: "#26324f",
    paper: "#e4e3e0",
    ink: "#12141c",
    muted: "#7c7f89",
    brand: "#2b3d6b",
    night: "#10141f",
    card: "#1b2236",
    cream: "#eceae6",
    device: "#a7a9b2",
    glow: "#8fd0ff",
    satin: ["#0b1020", "#46557f", "#dde3f2"] as [string, string, string],
  },
}

export const DEFAULT_NAV: MflLink[] = [
  { label: "About", href: "#about" },
  { label: "Care platform", href: "#features" },
  { label: "Our approach", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export const CAT_COLORS = ["#f1dfe2", "#d3aab3", "#bb7f8e", "#8d6472", "#e7b5ad"]

export const DEFAULT_CARDS: MflStatCard[] = [
  {
    title: "Clinical inputs",
    periods: [
      {
        label: "Overview",
        range: "One connected maternal care picture",
        amount: 3,
        change: 0,
        categories: [
          { label: "Clinical history", value: 1 },
          { label: "Real-time vitals", value: 1 },
          { label: "Underlying conditions", value: 1 },
        ],
      },
    ],
  },
  {
    title: "Risk pathways",
    periods: [
      {
        label: "Overview",
        range: "AI-supported signals for clinician review",
        amount: 2,
        change: 0,
        categories: [
          { label: "Postpartum hemorrhage", value: 1 },
          { label: "Preeclampsia", value: 1 },
        ],
      },
    ],
  },
  {
    title: "Care ecosystem",
    periods: [
      {
        label: "Overview",
        range: "Connected care technology",
        amount: 3,
        change: 0,
        categories: [
          { label: "Mobile app", value: 1 },
          { label: "AI models", value: 1 },
          { label: "IoT devices", value: 1 },
        ],
      },
    ],
  },
  {
    title: "Shared context",
    periods: [
      {
        label: "Overview",
        range: "Information for clinical review",
        amount: 3,
        change: 0,
        categories: [
          { label: "Clinical history", value: 1 },
          { label: "Real-time vitals", value: 1 },
          { label: "Underlying conditions", value: 1 },
        ],
      },
    ],
  },
]

export const DEFAULT_STATS: MflStat[] = [
  { value: 3, label: "Clinical inputs brought together" },
  { value: 3, label: "Connected layers: mobile, AI and IoT" },
  { value: 2, label: "Maternal risk pathways supported" },
]

export const DEFAULT_WALLETS: MflWallet[] = [
  { code: "USD", symbol: "$", balance: 148250, perUsd: 1, active: true },
  { code: "EUR", symbol: "€ ", balance: 63275.45, perUsd: 0.92, active: true },
  { code: "KRW", symbol: "₩ ", balance: 38253120, perUsd: 1380, active: true },
  { code: "IDR", symbol: "Rp ", balance: 309640000, perUsd: 16250, active: true },
  { code: "GBP", symbol: "£", balance: 12840.5, perUsd: 0.79, active: false },
  { code: "JPY", symbol: "¥", balance: 1265000, perUsd: 151, active: true },
]

export const DEFAULT_FOOTER: NonNullable<Props["footer"]> = {
  columns: [
    { title: "Care platform", links: [{ label: "Mobile app", href: "#features" }, { label: "AI decision support", href: "#features" }, { label: "IoT vitals", href: "#features" }] },
    { title: "Ruvimbo", links: [{ label: "Our approach", href: "#about" }, { label: "Contact", href: "#contact" }] },
    { title: "Clinical focus", links: [{ label: "Postpartum hemorrhage", href: "#features" }, { label: "Preeclampsia", href: "#features" }] },
  ],
  note: "Clinical decision support designed to inform—not replace—professional judgement.",
  socials: [],
}

export const DEFAULT_BACKER: NonNullable<Props["backer"]> = { prefix: "Clinical decision support", name: "Maternal care", mark: "M" }

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export const SPAN_LABELS = ["Yearly", "Half-year", "Quarter"]
export const SPAN_MONTHS = [12, 6, 3]

/* ---- defaults for the remaining props (kept here so the main file stays short) ---- */

export const DEFAULT_ABOUT: NonNullable<Props["about"]> = {
  kicker: "A connected approach to maternal care",
  statement:
    "Ruvimbo is a clinical decision support system combining clinical history, real-time vitals and underlying conditions with AI and connected devices to support earlier detection of postpartum hemorrhage and preeclampsia.",
  stats: DEFAULT_STATS,
}

export const DEFAULT_FEATURE_CARDS: NonNullable<NonNullable<Props["features"]>["cards"]> = [
  {
    label: "CARE WORKFLOW",
    title: "Mobile application",
    description: "Give care teams a shared place to review maternal information and relevant signals.",
  },
  {
    label: "CLINICAL CONTEXT",
    title: "History and conditions",
    description: "Bring pregnancy history and underlying conditions into each clinical review.",
  },
  {
    label: "REAL-TIME DATA",
    title: "Maternal vitals",
    description: "Consider current vital signs alongside the broader clinical picture.",
  },
  {
    label: "CONNECTED DEVICES",
    title: "IoT ecosystem",
    description: "Connect readings from compatible monitoring devices to the care workflow.",
  },
  {
    label: "AI MODELS",
    title: "Decision support",
    description: "Combine available history and vitals to surface patterns for clinician review.",
  },
  {
    label: "EARLY REVIEW",
    title: "Maternal risk pathways",
    description: "Support earlier attention to signals associated with postpartum hemorrhage and preeclampsia.",
  },
]

export const DEFAULT_FEATURES: NonNullable<Props["features"]> = {
  kicker: "One connected care ecosystem",
  title: "More context.\n*Earlier signals.*",
  subtitle: "A mobile application, AI models and IoT devices bring maternal information into one clinical workflow.",
  cards: DEFAULT_FEATURE_CARDS,
}

export const DEFAULT_CTA: NonNullable<Props["cta"]> = {
  title: "A clearer picture for *safer motherhood.*",
  subtitle: "See how Ruvimbo connects maternal history, vitals and AI-assisted decision support for care teams.",
  action: { label: "Explore the care platform", href: "#features" },
}
