type Chip = { x: number; y: number; glyph: string }

// Traces for the left half. The right half is the same board mirrored, so the
// device sits at the meeting point of both.
const TRACES = [
  "M0 236H96M156 236H232Q252 236 252 256V336Q252 356 272 356H430Q450 356 450 376V560Q450 580 470 580H600",
  "M0 470H118M178 470H300Q320 470 320 490V640Q320 660 340 660H612",
  "M84 0V122Q84 142 104 142H170",
  "M0 640H96M156 640H200Q220 640 220 660V760Q220 780 240 780H560",
  "M0 356H24M84 356H160",
  "M330 0V140Q330 160 350 160H380",
]

const CHIPS: Chip[] = [
  { x: 126, y: 236, glyph: "$" },
  { x: 148, y: 470, glyph: "%" },
  { x: 54, y: 356, glyph: "≡" },
  { x: 126, y: 640, glyph: "↗" },
  { x: 200, y: 142, glyph: "··" },
  { x: 410, y: 160, glyph: "◦" },
]

export function CircuitBoard({ uid, reduced, hot }: { uid: string; reduced: boolean; hot: number }) {
  const g = uid + "-pulse"
  const half = (side: number) => (
    <g transform={side ? "translate(1440 0) scale(-1 1)" : undefined}>
      {TRACES.map((d, i) => (
        <path key={"t" + i} d={d} className="mfl-trace" />
      ))}
      {!reduced &&
        TRACES.map((d, i) => (
          <path
            key={"p" + i}
            d={d}
            pathLength={1000}
            className="mfl-pulse"
            stroke={"url(#" + g + ")"}
            style={{ animationDelay: -((i * 1.7 + side * 2.3) % 6) + "s", animationDuration: 5 + ((i + side) % 3) + "s" }}
          />
        ))}
      {CHIPS.map((c, i) => {
        const on = hot === i + side * CHIPS.length
        return (
          <g key={"c" + i} className={"mfl-chip" + (on ? " is-hot" : "")} transform={"translate(" + c.x + " " + c.y + ")"}>
            <rect x="-28" y="-16" width="56" height="32" rx="8" />
            <text x="0" y="4.5" textAnchor="middle" transform={side ? "scale(-1 1)" : undefined}>
              {c.glyph}
            </text>
          </g>
        )
      })}
    </g>
  )
  return (
    <svg className="mfl-svg mfl-circuit" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--mfl-brand)" stopOpacity="0" />
          <stop offset=".7" stopColor="var(--mfl-brand)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--mfl-glow)" stopOpacity=".9" />
        </linearGradient>
      </defs>
      {half(0)}
      {half(1)}
    </svg>
  )
}

/** Centres of every chip in viewBox units (left half, then the mirrored right half). */
export function chipCenters(): { x: number; y: number }[] {
  return [...CHIPS.map((c) => ({ x: c.x, y: c.y })), ...CHIPS.map((c) => ({ x: 1440 - c.x, y: c.y }))]
}
