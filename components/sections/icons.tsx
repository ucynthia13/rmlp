export const PETAL = "M12 12C9.2 9.6 9.3 4 12 2.6C14.7 4 14.8 9.6 12 12Z"

export function Asterisk({ size = 16, color = "currentColor", className = "" }: { size?: number; color?: string; className?: string }) {
  return (
    <svg className={"mfl-svg " + className} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <g fill={color} stroke={color} strokeWidth="1.6" strokeLinejoin="round">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d={PETAL} transform={"rotate(" + a + " 12 12)"} />
        ))}
      </g>
    </svg>
  )
}

export function Chevron({ open }: { open?: boolean }) {
  return (
    <svg className={"mfl-svg mfl-chev" + (open ? " is-open" : "")} viewBox="0 0 10 10" width={9} height={9} aria-hidden="true">
      <path d="M2 3.6L5 6.6L8 3.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ up }: { up: boolean }) {
  return (
    <svg className="mfl-svg" viewBox="0 0 10 10" width={8} height={8} aria-hidden="true">
      <path d={up ? "M5 1.5L8.6 7.5H1.4Z" : "M5 8.5L8.6 2.5H1.4Z"} fill="currentColor" />
    </svg>
  )
}

export function Flag({ code, uid }: { code: string; uid: string }) {
  const clip = uid + "-flag-" + code
  const body = (() => {
    switch (code) {
      case "USD":
        return (
          <>
            <rect width="20" height="20" fill="#f4f1ec" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect key={i} y={i * 2.9} width="20" height="1.45" fill="#b4302f" />
            ))}
            <rect width="10" height="10" fill="#2b3a67" />
          </>
        )
      case "EUR":
        return (
          <>
            <rect width="20" height="20" fill="#2b4a9b" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={10 + 5.4 * Math.cos((i / 12) * Math.PI * 2)} cy={10 + 5.4 * Math.sin((i / 12) * Math.PI * 2)} r="0.9" fill="#f5cf4a" />
            ))}
          </>
        )
      case "KRW":
        return (
          <>
            <rect width="20" height="20" fill="#f4f1ec" />
            <path d="M5.5 10a4.5 4.5 0 0 1 9 0z" fill="#c23b3b" />
            <path d="M5.5 10a4.5 4.5 0 0 0 9 0z" fill="#2f4f9b" />
            <circle cx="7.75" cy="10" r="2.25" fill="#c23b3b" />
            <circle cx="12.25" cy="10" r="2.25" fill="#2f4f9b" />
          </>
        )
      case "IDR":
        return (
          <>
            <rect width="20" height="10" fill="#cf3b3b" />
            <rect y="10" width="20" height="10" fill="#f4f1ec" />
          </>
        )
      case "GBP":
        return (
          <>
            <rect width="20" height="20" fill="#2b3a67" />
            <path d="M0 0L20 20M20 0L0 20" stroke="#f4f1ec" strokeWidth="3" />
            <path d="M10 0V20M0 10H20" stroke="#f4f1ec" strokeWidth="5" />
            <path d="M10 0V20M0 10H20" stroke="#c23b3b" strokeWidth="2.6" />
          </>
        )
      case "JPY":
        return (
          <>
            <rect width="20" height="20" fill="#f4f1ec" />
            <circle cx="10" cy="10" r="4.4" fill="#c23b3b" />
          </>
        )
      default:
        return (
          <>
            <rect width="20" height="20" fill="#9a8f84" />
            <text x="10" y="13.2" textAnchor="middle" fontSize="8" fontWeight="600" fill="#fff" fontFamily="ui-sans-serif,system-ui,sans-serif">
              {code.slice(0, 2)}
            </text>
          </>
        )
    }
  })()
  return (
    <svg className="mfl-svg mfl-flag" viewBox="0 0 20 20" width={18} height={18} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <circle cx="10" cy="10" r="10" />
        </clipPath>
      </defs>
      <g clipPath={"url(#" + clip + ")"}>{body}</g>
      <circle cx="10" cy="10" r="9.6" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth=".8" />
    </svg>
  )
}
