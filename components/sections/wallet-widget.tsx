"use client"

import * as React from "react"
import { Flag } from "./icons"
import { MenuSelect } from "./menu-select"
import type { MflWallet } from "@/lib/types"
import { decimalsFor, formatMoney, totalIn } from "@/lib/utils"

/** Multi-currency wallet panel: pick a wallet and the total is re-added in its currency. */
export function WalletWidget({ wallets, growth, uid }: { wallets: MflWallet[]; growth: string; uid: string }) {
  const [sel, setSel] = React.useState(0)
  const [all, setAll] = React.useState(false)
  const cur = wallets[sel] || wallets[0]
  const total = cur ? totalIn(wallets, cur.perUsd) : 0
  const shown = all ? wallets : wallets.slice(0, 4)
  return (
    <div className="mfl-panel mfl-wallet">
      <div className="mfl-panel-row">
        <div>
          <p className="mfl-panel-k">Total Balance</p>
          <p className="mfl-wallet-total" key={sel} aria-live="polite">
            {cur ? formatMoney(total, cur.symbol, decimalsFor(cur.code)) : "—"}
          </p>
          <p className="mfl-wallet-g">{growth}</p>
        </div>
        {cur && (
          <MenuSelect
            label="Display currency"
            tone="light"
            options={wallets.map((w) => w.code)}
            value={sel}
            onChange={setSel}
            render={(o, i) => (
              <span className="mfl-cur">
                <Flag code={o} uid={uid + "m" + i} />
                {o}
              </span>
            )}
          />
        )}
      </div>
      <div className="mfl-panel-row mfl-wallet-h">
        <p>Wallets</p>
        {wallets.length > 4 && (
          <button type="button" className="mfl-link" aria-expanded={all} onClick={() => setAll((a) => !a)}>
            {all ? "Show less" : "See all"}
          </button>
        )}
      </div>
      <div className="mfl-wallet-grid">
        {shown.map((w, i) => (
          <button
            key={w.code}
            type="button"
            className={"mfl-wtile" + (i === sel ? " is-sel" : "")}
            aria-pressed={i === sel}
            onClick={() => setSel(i)}
            title={"Show the total in " + w.code}
          >
            <span className="mfl-cur">
              <Flag code={w.code} uid={uid + "t" + i} />
              {w.code}
            </span>
            <b>{formatMoney(w.balance, w.symbol, decimalsFor(w.code))}</b>
            <em className={w.active === false ? "is-off" : ""}>{w.active === false ? "Paused" : "Active"}</em>
          </button>
        ))}
      </div>
    </div>
  )
}
