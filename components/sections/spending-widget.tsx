"use client"

import * as React from "react"
import { MONTHS, SPAN_LABELS, SPAN_MONTHS } from "@/lib/content"
import { MenuSelect } from "./menu-select"
import { clamp, formatMoney, heatLevel } from "@/lib/utils"

/** Profit & loss heatmap: 12 months × 5 weeks, with a yearly / half-year / quarter range. */
export function SpendingWidget({ grid, budget }: { grid: number[][]; budget: number }) {
  const [span, setSpan] = React.useState(0)
  const [tip, setTip] = React.useState(null as null | { m: number; w: number })
  const months = SPAN_MONTHS[span]
  const first = 12 - months
  const cols = grid.slice(first)
  const scaled = budget * (months / 12)
  const total = cols.reduce((a, c) => a + c.reduce((b, v) => b + v, 0), 0)
  const max = Math.max(1, ...grid.flat())
  const pct = clamp(total / (scaled || 1), 0, 1)
  return (
    <div className="mfl-panel mfl-spend" onPointerLeave={() => setTip(null)}>
      <div className="mfl-panel-row">
        <p className="mfl-panel-k">Spending Overview</p>
        <MenuSelect label="Range" tone="light" options={SPAN_LABELS} value={span} onChange={(i) => (setSpan(i), setTip(null))} />
      </div>
      <div className="mfl-panel-row mfl-spend-sum">
        <p>
          <b key={span}>{formatMoney(total, "$", 2)}</b>
          <span> of {formatMoney(scaled, "$", 2)}</span>
        </p>
        <div className="mfl-spend-legend" aria-hidden="true">
          <span>
            <i className="lv2" />
            &gt;$500
          </span>
          <span>
            <i className="lv4" />
            &gt;$900
          </span>
        </div>
      </div>
      <div className="mfl-meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)} aria-label="Budget used">
        <i style={{ width: pct * 100 + "%" }} />
      </div>
      <div className="mfl-heat" style={{ gridTemplateColumns: "repeat(" + months + ", 1fr)" }}>
        {cols.map((col, ci) => (
          <div className="mfl-heat-col" key={first + ci}>
            {col.map((v, wi) => {
              const lv = heatLevel(v, max)
              const on = tip && tip.m === first + ci && tip.w === wi
              return (
                <button
                  key={wi}
                  type="button"
                  className={"mfl-cell lv" + lv + (on ? " is-on" : "")}
                  aria-label={MONTHS[first + ci] + ", week " + (wi + 1) + ": " + formatMoney(v, "$", 2)}
                  onPointerEnter={() => setTip({ m: first + ci, w: wi })}
                  onFocus={() => setTip({ m: first + ci, w: wi })}
                  onBlur={() => setTip(null)}
                  style={{ animationDelay: (ci * 5 + wi) * 14 + "ms" }}
                />
              )
            })}
            <span className="mfl-heat-m">{MONTHS[first + ci]}</span>
          </div>
        ))}
      </div>
      <p className="mfl-heat-tip" aria-live="polite">
        {tip ? (
          <>
            <b>{MONTHS[tip.m]}</b> · week {tip.w + 1} · {formatMoney(grid[tip.m][tip.w], "$", 2)}
          </>
        ) : (
          "Hover a week to see what went out."
        )}
      </p>
    </div>
  )
}
