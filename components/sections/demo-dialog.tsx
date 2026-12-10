"use client"

import * as React from "react"
import { Asterisk } from "./icons"
import type { ChangeEv, FormEv, MaroonFintechLandingProps, MflDemoRequest } from "@/lib/types"
import { isEmail } from "@/lib/utils"

/** The request-demo modal: focus trap, validation, sending and confirmation states. */
export function DemoDialog({
  open,
  onClose,
  brand,
  onRequestDemo,
}: {
  open: boolean
  onClose: () => void
  brand: string
  onRequestDemo?: MaroonFintechLandingProps["onRequestDemo"]
}) {
  const [form, setForm] = React.useState({ name: "", email: "", company: "", size: "Midwife or nurse" } as MflDemoRequest)
  const [state, setState] = React.useState("idle" as "idle" | "sending" | "done" | "error")
  const [err, setErr] = React.useState("")
  const boxRef = React.useRef(null as HTMLDivElement | null)
  const firstRef = React.useRef(null as HTMLInputElement | null)
  const alive = React.useRef(true)
  React.useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  React.useEffect(() => {
    if (!open) return
    const back = document.activeElement as HTMLElement | null
    setState("idle")
    setErr("")
    const t = window.setTimeout(() => firstRef.current?.focus(), 30)
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "Tab" && boxRef.current) {
        const f = boxRef.current.querySelectorAll("button, input, select")
        if (!f.length) return
        const a = f[0] as HTMLElement
        const z = f[f.length - 1] as HTMLElement
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault()
          z.focus()
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault()
          a.focus()
        }
      }
    }
    document.addEventListener("keydown", key)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener("keydown", key)
      back?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const set = (k: keyof MflDemoRequest) => (e: ChangeEv) => {
    const v = e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    if (err) setErr("")
  }

  const submit = async (e: FormEv) => {
    e.preventDefault()
    if (state === "sending") return
    if (!form.name.trim()) return setErr("Tell us who to ask for.")
    if (!isEmail(form.email)) return setErr("That email doesn't look right.")
    setErr("")
    setState("sending")
    try {
      const ok = onRequestDemo ? await onRequestDemo(form) : await new Promise((done: (v: boolean) => void) => setTimeout(() => done(true), 900))
      if (ok === false) throw new Error("rejected")
      if (alive.current) setState("done")
    } catch {
      if (alive.current) {
        setState("error")
        setErr("Something went wrong. Try again in a moment.")
      }
    }
  }

  return (
    <div className="mfl-modal" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mfl-dialog" role="dialog" aria-modal="true" aria-labelledby="mfl-dialog-h" ref={boxRef}>
        <button type="button" className="mfl-x" aria-label="Close" onClick={onClose}>
          <svg className="mfl-svg" viewBox="0 0 12 12" width={12} height={12} aria-hidden="true">
            <path d="M2 2L10 10M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        {state === "done" ? (
          <div className="mfl-done">
            <span className="mfl-done-mark">
              <Asterisk size={30} />
            </span>
            <h2 id="mfl-dialog-h">You&apos;re on the calendar.</h2>
            <p>We&apos;ll email {form.email.trim()} to arrange a walkthrough tailored to your care setting.</p>
            <button type="button" className="mfl-btn mfl-btn--brand" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="mfl-badge mfl-badge--light">
              <Asterisk size={10} /> Request a walkthrough
            </p>
            <h2 id="mfl-dialog-h">See how {brand.replace(/\.$/, "")} can support your care team.</h2>
            <p className="mfl-dialog-sub">A walkthrough of the Ruvimbo maternal care ecosystem for your team.</p>
            <label>
              <span>Full name</span>
              <input ref={firstRef} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Ada Mensah" />
            </label>
            <label>
              <span>Work email</span>
              <input value={form.email} onChange={set("email")} type="email" autoComplete="email" placeholder="ada@company.com" aria-invalid={!!err && !isEmail(form.email)} />
            </label>
            <div className="mfl-dialog-row">
              <label>
                <span>Care setting or organization</span>
                <input value={form.company} onChange={set("company")} autoComplete="organization" placeholder="Hospital, clinic or care program" />
              </label>
              <label>
                <span>Your role</span>
                <select value={form.size} onChange={set("size")}>
                  {["Midwife or nurse", "Clinician", "Care administrator", "Researcher", "Other"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mfl-err" role="alert">
              {err}
            </p>
            <button type="submit" className="mfl-btn mfl-btn--brand mfl-btn--wide" disabled={state === "sending"}>
              {state === "sending" ? "Sending request…" : "Request walkthrough"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
