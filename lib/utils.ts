import { MONTHS, PALETTES } from "./content"
import type { MflCategory, MflPalette, MflPaletteInput, MflPaletteName, MflWallet } from "./types"

export type Seg = { text: string; muted: boolean }

// "Smarter *Financial*" → [{Smarter, false}, {Financial, true}]. An unclosed
// asterisk mutes the rest of the string, which is what a writer means by it.
export function parseEmphasis(s: string): Seg[] {
  const out: Seg[] = []
  let muted = false
  for (const part of s.split("*")) {
    if (part) out.push({ text: part, muted })
    muted = !muted
  }
  return out
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

export function formatMoney(n: number, symbol: string, decimals: number): string {
  const fixed = Math.abs(n).toFixed(decimals)
  const dot = fixed.indexOf(".")
  const int = dot < 0 ? fixed : fixed.slice(0, dot)
  const frac = dot < 0 ? "" : fixed.slice(dot)
  return (n < 0 ? "-" : "") + symbol + int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + frac
}

// Currencies whose minor unit nobody uses.
export function decimalsFor(code: string): number {
  return code === "KRW" || code === "JPY" || code === "IDR" ? 0 : 2
}

export function formatCount(n: number, decimals: number): string {
  return formatMoney(n, "", decimals)
}

export function easeOutCubic(t: number): number {
  const u = 1 - clamp(t, 0, 1)
  return 1 - u * u * u
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Donut arcs in pathLength=100 units. Each arc gives up `gap` so neighbours
// never touch; an arc smaller than the gap still shows as a sliver.
export function donutArcs(values: number[], gap: number): { start: number; len: number }[] {
  const total = values.reduce((a, v) => a + Math.max(0, v), 0)
  if (!total) return values.map(() => ({ start: 0, len: 0 }))
  const g = values.filter((v) => v > 0).length > 1 ? gap : 0
  let at = 0
  return values.map((v) => {
    const share = (Math.max(0, v) / total) * 100
    const arc = { start: at + g / 2, len: share > 0 ? Math.max(0.6, share - g) : 0 }
    at += share
    return arc
  })
}

// Every wallet in dollars, then into the display currency.
export function totalIn(wallets: MflWallet[], perUsd: number): number {
  return wallets.reduce((sum, w) => sum + (w.perUsd > 0 ? w.balance / w.perUsd : 0), 0) * perUsd
}

// 12 months × 5 weeks of spending, seeded so server and client agree. Months
// drift seasonally and a few weeks spike, like a real ledger.
export function spendingGrid(seed: number): number[][] {
  const r = mulberry32(seed)
  return MONTHS.map((_, m) => {
    const season = 1 + 0.35 * Math.sin((m / 12) * Math.PI * 2 + 1.2)
    return [0, 1, 2, 3, 4].map(() => {
      const spike = r() > 0.86 ? 2.2 : 1
      return Math.round((120 + r() * 520) * season * spike * 100) / 100
    })
  })
}

// Five shades. Level 0 is the quietest cell; level 4 the loudest.
export function heatLevel(v: number, max: number): number {
  if (!(max > 0) || !(v > 0)) return 0
  return clamp(Math.floor((v / max) * 5), 0, 4)
}

export function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim())
}

// Arrow keys, Home and End inside a menu. Wraps.
export function nextIndex(i: number, key: string, n: number): number {
  if (n <= 0) return -1
  if (key === "ArrowDown") return (i + 1 + n) % n
  if (key === "ArrowUp") return (i - 1 + n) % n
  if (key === "Home") return 0
  if (key === "End") return n - 1
  return i
}

// The statement as words, with "{mark}" kept as its own token so the tile
// trio can sit inline and still count as a step in the reveal.
export function statementTokens(s: string): string[] {
  return s
    .replace(/\*/g, "")
    .replace(/\{mark\}/g, " {mark} ")
    .split(/\s+/)
    .filter(Boolean)
}

export function resolvePalette(p: MflPaletteName | MflPaletteInput | undefined): MflPalette {
  if (typeof p === "string") return PALETTES[p] || PALETTES.maroon
  return Object.assign({}, PALETTES.maroon, p || {})
}

/** Resolved spending grid: user-supplied 12 months × up to 5 weeks, or a seeded year. */
export function resolveSpendingGrid(months: number[][] | undefined, seed: number | undefined): number[][] {
  if (months && months.length === 12) return months.map((c) => [0, 1, 2, 3, 4].map((i) => Math.max(0, c[i] || 0)))
  return spendingGrid(seed ?? 7)
}

export type { MflCategory }
