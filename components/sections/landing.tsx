"use client"

// Maroon Fintech Landing, split into small components.
// Original single-file component by Kedhareswer Naidu (MIT). See README.md.
//
// This file only owns what the whole page shares: the palette variables, the
// scrolled flag for the sticky nav, the in-page link handler and the demo
// dialog. Each section owns its own state.
import * as React from "react"
import { AboutSection } from "./about-section"
import { CtaSection } from "./cta-section"
import {
  DEFAULT_ABOUT,
  DEFAULT_BACKER,
  DEFAULT_CARDS,
  DEFAULT_CTA,
  DEFAULT_FEATURES,
  DEFAULT_FOOTER,
  DEFAULT_NAV,
} from "@/lib/content"
import { DemoDialog } from "./demo-dialog"
import { FeaturesSection } from "./features-section"
import { Hero } from "./hero"
import { useReducedMotion, useRevealOnScroll } from "@/lib/hooks"
import { Asterisk } from "./icons"
import { NavBar } from "./nav-bar"
import { SiteFooter } from "./site-footer"
import { MFL_CSS } from "./styles"
import type { AnchorEv, MaroonFintechLandingProps } from "@/lib/types"
import { resolvePalette } from "@/lib/utils"

export default function MaroonFintechLanding({
  brand = "ruvimbo.",
  logo,
  nav = DEFAULT_NAV,
  login = null,
  signup = { label: "Explore platform", href: "#features" },
  backer = DEFAULT_BACKER,
  title = "Earlier *signals.*\nSafer motherhood.",
  subtitle = "Clinical decision support combining history, real-time vitals and underlying conditions to support earlier detection of postpartum hemorrhage and preeclampsia.",
  primaryAction = { label: "Explore the platform", href: "#features" },
  secondaryAction = { label: "Request a walkthrough" },
  statCards = DEFAULT_CARDS,
  about = DEFAULT_ABOUT,
  features = DEFAULT_FEATURES,
  cta = DEFAULT_CTA,
  footer = DEFAULT_FOOTER,
  palette = "maroon",
  onRequestDemo,
  currentYear = 2026,
  height = "100svh",
  className = "",
}: MaroonFintechLandingProps) {
  const uid = React.useId().replace(/:/g, "")
  const reduced = useReducedMotion()
  const pal = resolvePalette(palette)
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const [scrolled, setScrolled] = React.useState(false)
  const [demoOpen, setDemoOpen] = React.useState(false)
  const openDemo = React.useCallback(() => setDemoOpen(true), [])
  const closeDemo = React.useCallback(() => setDemoOpen(false), [])

  const brandWord = brand.replace(/\.$/, "")
  const brandDot = brand.endsWith(".")

  // In-page links (#about, #features, #contact) scroll smoothly; anything else is left alone.
  const go = (href: string | undefined, e: AnchorEv) => {
    if (!href || !href.startsWith("#")) return
    const target = rootRef.current?.querySelector('[data-sec="' + href.slice(1) + '"]')
    if (!target) {
      if (href === "#") e.preventDefault()
      return
    }
    e.preventDefault()
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
  }

  // the sticky nav gets a shadow once the page has scrolled
  React.useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const root = rootRef.current
      if (root) setScrolled(root.getBoundingClientRect().top < -40)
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
  }, [])

  useRevealOnScroll(rootRef, reduced)

  const rootStyle = {
    "--mfl-frame": pal.frame,
    "--mfl-paper": pal.paper,
    "--mfl-ink": pal.ink,
    "--mfl-muted": pal.muted,
    "--mfl-brand": pal.brand,
    "--mfl-night": pal.night,
    "--mfl-card": pal.card,
    "--mfl-cream": pal.cream,
    "--mfl-device": pal.device,
    "--mfl-glow": pal.glow,
    "--mfl-sat-dark": pal.satin[0],
    "--mfl-sat-mid": pal.satin[1],
    "--mfl-sat-light": pal.satin[2],
  } as React.CSSProperties

  const mark = logo ?? (
    <span className="mfl-logo-mark" aria-hidden="true">
      <Asterisk size={13} color={pal.cream} />
    </span>
  )

  return (
    <div ref={rootRef} className={"mfl-root " + className} style={rootStyle} data-scrolled={scrolled || undefined}>
      <style>{MFL_CSS}</style>

      <NavBar
        uid={uid}
        brandWord={brandWord}
        brandDot={brandDot}
        mark={mark}
        nav={nav}
        login={login}
        signup={signup}
        go={go}
        onHome={() => rootRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })}
      />

      <Hero
        title={title}
        subtitle={subtitle}
        backer={backer}
        primaryAction={primaryAction}
        secondaryAction={secondaryAction}
        statCards={statCards}
        height={height}
        go={go}
        onOpenDemo={openDemo}
      />

      <main className="mfl-night">
        {about && <AboutSection about={about} uid={uid} reduced={reduced} />}
        {features && <FeaturesSection features={features} uid={uid} />}
        {cta && <CtaSection cta={cta} pal={pal} uid={uid} go={go} onOpenDemo={openDemo} />}
        {footer && <SiteFooter footer={footer} brandWord={brandWord} brandDot={brandDot} mark={mark} go={go} currentYear={currentYear} />}
      </main>

      <DemoDialog open={demoOpen} onClose={closeDemo} brand={brand} onRequestDemo={onRequestDemo} />
    </div>
  )
}
