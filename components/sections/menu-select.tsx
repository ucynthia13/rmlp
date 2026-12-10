"use client"

import * as React from "react"
import { useDismiss } from "@/lib/hooks"
import { Chevron } from "./icons"
import { nextIndex } from "@/lib/utils"

/** A tiny listbox button, used by the stat cards, the wallet and the heatmap. */
export function MenuSelect({
  label,
  options,
  value,
  onChange,
  tone = "dark",
  render,
}: {
  label: string
  options: string[]
  value: number
  onChange: (i: number) => void
  tone?: "dark" | "light"
  render?: (o: string, i: number) => React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState(value)
  const boxRef = React.useRef(null as HTMLDivElement | null)
  const btnRef = React.useRef(null as HTMLButtonElement | null)
  const listRef = React.useRef(null as HTMLUListElement | null)
  const id = React.useId().replace(/:/g, "")
  const close = React.useCallback(() => {
    setOpen(false)
    btnRef.current?.focus()
  }, [])
  useDismiss(open, close, boxRef)
  React.useEffect(() => {
    if (open) {
      setActive(value)
      listRef.current?.focus()
    }
  }, [open, value])

  const pick = (i: number) => {
    onChange(i)
    close()
  }

  return (
    <div className={"mfl-menu mfl-menu--" + tone} ref={boxRef}>
      <button
        ref={btnRef}
        type="button"
        className="mfl-menu-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label + ": " + options[value]}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault()
            setOpen(true)
          }
        }}
      >
        {render ? render(options[value], value) : options[value]}
        <Chevron open={open} />
      </button>
      {open && (
        <ul
          ref={listRef}
          className="mfl-menu-list"
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={id + "-" + active}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              pick(active)
            } else if (e.key === "Tab") setOpen(false)
            else {
              const n = nextIndex(active, e.key, options.length)
              if (n !== active) {
                e.preventDefault()
                setActive(n)
              }
            }
          }}
        >
          {options.map((o, i) => (
            <li
              key={o + i}
              id={id + "-" + i}
              role="option"
              aria-selected={i === value}
              className={"mfl-menu-opt" + (i === active ? " is-active" : "")}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(i)}
            >
              {render ? render(o, i) : o}
              {i === value && (
                <svg className="mfl-svg" viewBox="0 0 12 12" width={10} height={10} aria-hidden="true">
                  <path d="M2.5 6.2L5 8.6L9.5 3.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
