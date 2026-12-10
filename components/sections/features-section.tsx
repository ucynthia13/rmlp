"use client"

import * as React from "react"
import { DEFAULT_FEATURE_CARDS } from "@/lib/content"
import { Asterisk } from "./icons"
import { Lines } from "./lines"
import type { MaroonFintechLandingProps } from "@/lib/types"

type Props = MaroonFintechLandingProps

export function FeaturesSection({
  features,
  uid,
}: {
  features: NonNullable<Props["features"]>
  uid: string
}) {
  const cards = features.cards ?? DEFAULT_FEATURE_CARDS

  return (
    <section className="mfl-feat" data-sec="features" aria-labelledby={uid + "-feat"}>
      <div className="mfl-feat-in">
        <p className="mfl-badge mfl-rise">
          <Asterisk size={10} /> {features.kicker ?? "Our features"}
        </p>
        <h2 className="mfl-h2 mfl-rise" id={uid + "-feat"}>
          <Lines text={features.title} />
        </h2>
        {features.subtitle && <p className="mfl-feat-sub mfl-rise">{features.subtitle}</p>}
        <div className="mfl-fcards">
          {cards.slice(0, 6).map((card, i) => (
            <article className="mfl-fcard mfl-rise" key={card.title + i}>
              <div className="mfl-fmedia" aria-hidden="true">
                <div className="mfl-health-panel">
                  <div className="mfl-health-head">
                    <p className="mfl-health-k">{card.label}</p>
                    <span className="mfl-health-live">For review</span>
                  </div>
                  <div className="mfl-health-row">
                    <span className="mfl-health-dot" />
                    <span>{card.title}</span>
                  </div>
                  <p className="mfl-health-foot">{card.description}</p>
                </div>
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
