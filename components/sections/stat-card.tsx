"use client"

import * as React from "react"
import { CAT_COLORS } from "@/lib/content"
import { Arrow } from "./icons"
import { MenuSelect } from "./menu-select"
import type { MflCategory, MflStatCard } from "@/lib/types"
import { donutArcs, formatCount } from "@/lib/utils"

function Donut({
  cats,
  hover,
  setHover,
  colors,
}: {
  cats: MflCategory[]
  hover: number
  setHover: (i: number) => void
  colors: string[]
}) {
  const arcs = donutArcs(
    cats.map((c) => c.value),
    3,
  )
  const total = cats.reduce((a, c) => a + c.value, 0)
  const shown = hover >= 0 && cats[hover] ? Math.round((cats[hover].value / (total || 1)) * 100) + "%" : ""
  return (
    <svg className="mfl-svg mfl-donut" viewBox="0 0 64 64" width={64} height={64} role="img" aria-label="Category split" onPointerLeave={() => setHover(-1)}>
      <circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="9" />
      {arcs.map((a, i) =>
        a.len > 0 ? (
          <circle
            key={i}
            cx="32"
            cy="32"
            r="24"
            fill="none"
            pathLength={100}
            stroke={cats[i].color || colors[i % colors.length]}
            strokeWidth={hover === i ? 11 : 9}
            strokeDasharray={a.len + " " + (100 - a.len)}
            strokeDashoffset={-a.start}
            transform="rotate(-90 32 32)"
            className={"mfl-arc" + (hover >= 0 && hover !== i ? " is-dim" : "")}
            onPointerEnter={() => setHover(i)}
          />
        ) : null,
      )}
      <text x="32" y="35.5" textAnchor="middle" className="mfl-donut-t">
        {shown}
      </text>
    </svg>
  )
}

/** One of the two dark cards at the hero's feet: an overview and its component signals. */
export function StatCard({ card }: { card: MflStatCard }) {
  const [pi, setPi] = React.useState(0)
  const [hover, setHover] = React.useState(-1)
  const p = card.periods[pi] || card.periods[0]
  if (!p) return null
  const up = p.change >= 0
  return (
    <article className="mfl-stat">
      <header className="mfl-stat-top">
        <div>
          <h3 className="mfl-stat-t">{card.title}</h3>
          <p className="mfl-stat-d">{p.range}</p>
        </div>
        {card.periods.length > 1 && (
          <div className="mfl-stat-tools">
            <span className="mfl-ico" aria-hidden="true">
              <svg className="mfl-svg" viewBox="0 0 12 12" width={10} height={10}>
                <rect x="1.5" y="2.5" width="9" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
                <path d="M1.5 5H10.5M4 1.5V3.5M8 1.5V3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
              </svg>
            </span>
            <MenuSelect label={card.title + " period"} options={card.periods.map((x) => x.label)} value={pi} onChange={(i) => (setPi(i), setHover(-1))} />
          </div>
        )}
      </header>
      <div className="mfl-stat-amt" key={pi}>
        {formatCount(p.amount, 0)}
      </div>
      {p.change !== 0 && (
        <div className="mfl-stat-chg">
          <span className={"mfl-chg" + (up ? "" : " is-down")}>
            <Arrow up={up} />
            {Math.abs(p.change).toFixed(1)}%
          </span>
          <span>from last {pi === 2 ? "day" : pi === 1 ? "week" : "month"}</span>
        </div>
      )}
      <div className="mfl-stat-split">
        <Donut cats={p.categories} hover={hover} setHover={setHover} colors={CAT_COLORS} />
        <div className="mfl-legend">
          <p className="mfl-legend-h">All categories</p>
          <ul>
            {p.categories.slice(0, 4).map((c, i) => (
              <li
                key={c.label}
                className={hover >= 0 && hover !== i ? "is-dim" : ""}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(-1)}
              >
                <i style={{ background: c.color || CAT_COLORS[i % CAT_COLORS.length] }} />
                <span>{c.label}</span>
                <b>{formatCount(c.value, 0)}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
