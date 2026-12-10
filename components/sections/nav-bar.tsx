"use client"

import * as React from "react"
import { useDismiss } from "@/lib/hooks"
import type { GoFn, MflLink } from "@/lib/types"

/** Sticky pill nav with the fold-out menu and the login / sign-up buttons. */
export function NavBar({
  uid,
  brandWord,
  brandDot,
  mark,
  nav,
  login,
  signup,
  go,
  onHome,
}: {
  uid: string
  brandWord: string
  brandDot: boolean
  mark: React.ReactNode
  nav: MflLink[]
  login: MflLink | null
  signup: MflLink | null
  go: GoFn
  onHome: () => void
}) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuBoxRef = React.useRef(null as HTMLDivElement | null)
  const closeMenu = React.useCallback(() => setMenuOpen(false), [])
  useDismiss(menuOpen, closeMenu, menuBoxRef)

  // every link closes the menu, then lets the page handle in-page scrolling
  const handle: GoFn = (href, e) => {
    setMenuOpen(false)
    go(href, e)
  }

  return (
    <nav className="mfl-nav" aria-label="Main">
      <div className="mfl-nav-l" ref={menuBoxRef}>
        <div className="mfl-logo-pill">
          <a
            href="#"
            className="mfl-logo"
            onClick={(e) => {
              e.preventDefault()
              onHome()
            }}
          >
            {mark}
            <span>
              {brandWord}
              {brandDot && <span className="mfl-dot">.</span>}
            </span>
          </a>
          {nav.length > 0 && (
            <button
              type="button"
              className={"mfl-burger" + (menuOpen ? " is-open" : "")}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls={uid + "-menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <i />
              <i />
            </button>
          )}
        </div>
        {menuOpen && (
          <div className="mfl-dropdown" id={uid + "-menu"}>
            <ul>
              {nav.map((l, i) => (
                <li key={l.label} style={{ animationDelay: i * 40 + "ms" }}>
                  <a href={l.href || "#"} onClick={(e) => handle(l.href, e)}>
                    <span className="mfl-dd-n">0{i + 1}</span>
                    {l.label}
                    <svg className="mfl-svg" viewBox="0 0 12 12" width={12} height={12} aria-hidden="true">
                      <path d="M3 9L9 3M4 3H9V8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mfl-dd-foot">
              <span className="mfl-live" />
              Maternal care, connected
            </div>
          </div>
        )}
      </div>
      <div className="mfl-nav-r">
        {login && (
          <a className="mfl-btn mfl-btn--brand mfl-btn--sm" href={login.href || "#"} onClick={(e) => handle(login.href, e)}>
            {login.label}
          </a>
        )}
        {signup && (
          <a className="mfl-btn mfl-btn--white mfl-btn--sm" href={signup.href || "#"} onClick={(e) => handle(signup.href, e)}>
            {signup.label}
          </a>
        )}
      </div>
    </nav>
  )
}
