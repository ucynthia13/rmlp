import { Lines } from "./lines"
import { StatCard } from "./stat-card"
import type { GoFn, MaroonFintechLandingProps, MflLink, MflStatCard } from "@/lib/types"

/**
 * The cream hero: backer badge, headline and four clinical summary cards.
 */
export function Hero({
  title,
  subtitle,
  backer,
  primaryAction,
  secondaryAction,
  statCards,
  height,
  go,
  onOpenDemo,
}: {
  title: string
  subtitle?: string
  backer: MaroonFintechLandingProps["backer"]
  primaryAction: MflLink
  secondaryAction: MflLink
  statCards: MflStatCard[]
  height: string
  go: GoFn
  onOpenDemo: () => void
}) {

  return (
    <header
      className="mfl-hero"
      style={{ minHeight: "min(640px, calc(" + height + " - 120px))" }}
    >
      <div className="mfl-hero-head">
        {backer && (
          <p className="mfl-backer mfl-in" style={{ animationDelay: "60ms" }}>
            {backer.prefix ?? "Backed by"}
            <span className="mfl-backer-mark" aria-hidden="true">
              {backer.mark ?? backer.name.slice(0, 1)}
            </span>
            <b>{backer.name}</b>
          </p>
        )}
        <h1 className="mfl-h1">
          <Lines text={title} className="mfl-in" />
        </h1>
        {subtitle && (
          <p className="mfl-sub mfl-in" style={{ animationDelay: "260ms" }}>
            {subtitle}
          </p>
        )}
        <div className="mfl-cta-row mfl-in" style={{ animationDelay: "340ms" }}>
          <a className="mfl-btn mfl-btn--brand" href={primaryAction.href || "#"} onClick={(e) => go(primaryAction.href, e)}>
            {primaryAction.label}
          </a>
          {secondaryAction.href ? (
            <a className="mfl-btn mfl-btn--white" href={secondaryAction.href} onClick={(e) => go(secondaryAction.href, e)}>
              {secondaryAction.label}
            </a>
          ) : (
            <button type="button" className="mfl-btn mfl-btn--white" onClick={onOpenDemo}>
              {secondaryAction.label}
            </button>
          )}
        </div>
      </div>

      <div className="mfl-hero-foot">
        {statCards.slice(0, 4).map((card, i) => (
          <StatCard key={card.title + i} card={card} />
        ))}
      </div>
    </header>
  )
}
