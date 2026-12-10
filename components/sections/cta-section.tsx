"use client"

import { Asterisk } from "./icons"
import { Lines } from "./lines"
import type { GoFn, MaroonFintechLandingProps, MflPalette } from "@/lib/types"

/** Closing call to action with the request-demo button. */
export function CtaSection({
  cta,
  pal,
  uid,
  go,
  onOpenDemo,
}: {
  cta: NonNullable<MaroonFintechLandingProps["cta"]>
  pal: MflPalette
  uid: string
  go: GoFn
  onOpenDemo: () => void
}) {
  return (
    <section className="mfl-cta" data-sec="contact" aria-labelledby={uid + "-cta"}>
      <div className="mfl-cta-mark mfl-rise" aria-hidden="true">
        <Asterisk size={28} color={pal.cream} />
      </div>
      <h2 className="mfl-h2 mfl-rise" id={uid + "-cta"}>
        <Lines text={cta.title} />
      </h2>
      {cta.subtitle && <p className="mfl-feat-sub mfl-rise">{cta.subtitle}</p>}
      <div className="mfl-cta-row mfl-rise">
        {cta.action && (
          <a className="mfl-btn mfl-btn--cream" href={cta.action.href || "#"} onClick={(e) => go(cta.action?.href, e)}>
            {cta.action.label}
          </a>
        )}
        <button type="button" className="mfl-btn mfl-btn--ghost" onClick={onOpenDemo}>
          Request a walkthrough
        </button>
      </div>
    </section>
  )
}
