import type * as React from "react"

export type MflLink = { label: string; href?: string }

export type MflCategory = { label: string; value: number; color?: string }

export type MflPeriod = {
  /** Shown in the card's period menu, e.g. "Month". */
  label: string
  /** The date range under the title. */
  range: string
  amount: number
  /** Percent versus the previous period. Negative shows a falling arrow. */
  change: number
  categories: MflCategory[]
}

export type MflStatCard = { title: string; periods: MflPeriod[] }

export type MflStat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }

export type MflWallet = {
  /** ISO code: USD, EUR, KRW, IDR, GBP and JPY get a drawn flag. */
  code: string
  symbol: string
  balance: number
  /** Units of this currency per one US dollar. Used to total the wallets. */
  perUsd: number
  active?: boolean
}

export type MflPaletteName = "maroon" | "forest" | "midnight"

export type MflPalette = {
  frame: string
  paper: string
  ink: string
  muted: string
  brand: string
  night: string
  card: string
  cream: string
  device: string
  glow: string
  /** The satin behind the feature panel: shadow, sheen and highlight. */
  satin: [string, string, string]
}

export type MflPaletteInput = {
  frame?: string
  paper?: string
  ink?: string
  muted?: string
  brand?: string
  night?: string
  card?: string
  cream?: string
  device?: string
  glow?: string
  satin?: [string, string, string]
}

export type MflDemoRequest = { name: string; email: string; company: string; size: string }

export interface MaroonFintechLandingProps {
  /** Brand name. A trailing "." is drawn as part of the wordmark. */
  brand?: string
  /** Replaces the drawn asterisk mark beside the brand. */
  logo?: React.ReactNode
  /** Links in the fold-out menu. `#about`, `#features`, `#contact` scroll in-page. */
  nav?: MflLink[]
  login?: MflLink | null
  signup?: MflLink | null
  /** The badge above the headline. `null` hides it. */
  backer?: { prefix?: string; name: string; mark?: string } | null
  /** Wrap words in *asterisks* to mute them. "\n" breaks the line. */
  title?: string
  subtitle?: string
  primaryAction?: MflLink
  /** Without an href this opens the request-demo dialog. */
  secondaryAction?: MflLink
  /** Up to four clinical summary cards shown at the hero's feet. */
  statCards?: MflStatCard[]
  /** `{mark}` in the statement places the three-tile mark inline. *Asterisks* are ignored here. */
  about?: { kicker?: string; statement: string; stats?: MflStat[] } | null
  features?: {
    kicker?: string
    title: string
    subtitle?: string
    cards?: { label: string; title: string; description: string }[]
  } | null
  cta?: { title: string; subtitle?: string; action?: MflLink } | null
  footer?: { columns?: { title: string; links: MflLink[] }[]; note?: string; socials?: MflLink[] } | null
  palette?: MflPaletteName | MflPaletteInput
  /** Called with the dialog's fields. Return (or resolve to) `false`, or throw, to show an error. */
  onRequestDemo?: (data: MflDemoRequest) => unknown
  /** Minimum height of the hero. A definite length, so it survives any host layout. */
  height?: string
  /** Copyright year passed from the Server Component to keep the client render deterministic. */
  currentYear?: number
  className?: string
}

/** Link click handler shared by the nav, hero, CTA and footer. Scrolls in-page `#sections`. */
export type GoFn = (href: string | undefined, e: AnchorEv) => void

export type PointerEv = React.PointerEvent<HTMLElement>
export type AnchorEv = React.MouseEvent<HTMLAnchorElement>
export type ChangeEv = React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
export type FormEv = React.FormEvent<HTMLFormElement>
