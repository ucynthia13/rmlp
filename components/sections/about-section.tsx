"use client"

import * as React from "react"
import { Asterisk } from "./icons"
import { clamp, easeOutCubic, formatCount, statementTokens } from "@/lib/utils"
import { MaroonFintechLandingProps } from "@/lib/types"

/**
 * The dark "about" statement. Words light up as you scroll past, and the
 * stats count up when they come into view.
 */
export function AboutSection({
  about,
  uid,
  reduced,
}: {
  about: NonNullable<MaroonFintechLandingProps["about"]>
  uid: string
  reduced: boolean
}) {
  const statementRef = React.useRef(null as HTMLParagraphElement | null)
  const statsRef = React.useRef(null as HTMLDivElement | null)
  const [lit, setLit] = React.useState(0)
  const [counts, setCounts] = React.useState(0)
  const tokens = React.useMemo(() => statementTokens(about.statement), [about.statement])

  // word-by-word reveal tied to scroll position
  React.useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const st = statementRef.current
      if (!st) return
      const r = st.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // first word lights as the paragraph's top crosses 85% of the
      // viewport; the last as its bottom crosses 55%.
      const start = vh * 0.85
      const end = vh * 0.55
      const prog = clamp((start - r.top) / (start - end + r.height), 0, 1)
      setLit(reduced ? tokens.length : Math.round(prog * tokens.length))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    on()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [tokens.length, reduced])

  // count the stats up once they are 40% visible
  React.useEffect(() => {
    const el = statsRef.current
    if (!el) return
    if (reduced || typeof IntersectionObserver === "undefined") {
      setCounts(1)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((x) => x.isIntersecting)) return
        io.disconnect()
        const t0 = performance.now()
        const step = (t: number) => {
          const k = easeOutCubic((t - t0) / 1600)
          setCounts(k)
          if (k < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section className="mfl-about" data-sec="about" aria-labelledby={uid + "-about"}>
      <p className="mfl-badge mfl-rise" id={uid + "-about"}>
        <Asterisk size={10} /> {about.kicker ?? "About us"}
      </p>
      <p className="mfl-statement" ref={statementRef}>
        {tokens.map((w, i) => {
          const on = i < lit
          if (w === "{mark}")
            return (
              <span key={i} className={"mfl-trio" + (on ? " is-on" : "")} aria-hidden="true">
                <i>
                  <Asterisk size={14} color="var(--mfl-cream)" />
                </i>
                <i>
                  <Asterisk size={14} color="var(--mfl-night)" />
                </i>
                <i>
                  <Asterisk size={14} color="var(--mfl-night)" />
                </i>{" "}
              </span>
            )
          return (
            <span key={i} className={"mfl-w" + (on ? " is-on" : "")}>
              {w}{" "}
            </span>
          )
        })}
      </p>
      {about.stats && about.stats.length > 0 && (
        <div className="mfl-stats" ref={statsRef}>
          {about.stats.map((s) => (
            <div className="mfl-statnum mfl-rise" key={s.label}>
              <p className="mfl-statnum-v">
                {s.prefix}
                {formatCount(s.value * counts, s.decimals ?? 0)}
                {s.suffix}
              </p>
              <p className="mfl-statnum-l">{s.label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
