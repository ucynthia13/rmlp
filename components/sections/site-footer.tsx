"use client"

import type * as React from "react"
import type { GoFn, MaroonFintechLandingProps } from "@/lib/types"

/** Link columns, the giant wordmark and the bottom bar. */
export function SiteFooter({
  footer,
  brandWord,
  brandDot,
  mark,
  go,
  currentYear,
}: {
  footer: NonNullable<MaroonFintechLandingProps["footer"]>
  brandWord: string
  brandDot: boolean
  mark: React.ReactNode
  go: GoFn
  currentYear: number
}) {
  return (
    <footer className="mfl-foot">
      <div className="mfl-foot-top">
        <div className="mfl-foot-brand">
          <span className="mfl-logo">
            {mark}
            <span>
              {brandWord}
              {brandDot && <span className="mfl-dot">.</span>}
            </span>
          </span>
          {footer.note && <p>{footer.note}</p>}
        </div>
        {(footer.columns ?? []).map((c) => (
          <div className="mfl-foot-col" key={c.title}>
            <p>{c.title}</p>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href || "#"} onClick={(e) => go(l.href || "#", e)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mfl-wordmark" aria-hidden="true">
        {brandWord}
        {brandDot && <span>.</span>}
      </p>
      <div className="mfl-foot-bot">
        <span>
          © {currentYear} {brandWord}. All rights reserved.
        </span>
        <span className="mfl-foot-soc">
          {(footer.socials ?? []).map((s) => (
            <a key={s.label} href={s.href || "#"} onClick={(e) => go(s.href || "#", e)}>
              {s.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  )
}
