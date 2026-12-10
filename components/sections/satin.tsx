/** The lit fabric behind the feature panel and its two cards. */
export function Satin({ uid, variant = 0 }: { uid: string; variant?: number }) {
  const p = uid + "-satin" + variant
  const flip = variant % 2 === 1
  // stop colours go through style so the palette's CSS variables reach them
  const stop = (offset: string, color: string, opacity: number) => (
    <stop offset={offset} style={{ stopColor: "var(--mfl-sat-" + color + ")", stopOpacity: opacity }} />
  )
  const ink = (color: string) => ({ stroke: "var(--mfl-sat-" + color + ")" })
  return (
    <svg className="mfl-svg mfl-satin" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={p + "-sun"} cx="0.9" cy="0.08" r="0.55">
          {stop("0", "light", 1)}
          {stop(".35", "mid", 0.6)}
          {stop("1", "dark", 0)}
        </radialGradient>
        <linearGradient id={p + "-band"} x1="0" y1="1" x2="1" y2="0">
          {stop("0", "dark", 0)}
          {stop(".3", "mid", 0.7)}
          {stop(".55", "light", 0.95)}
          {stop(".75", "mid", 0.6)}
          {stop("1", "dark", 0)}
        </linearGradient>
        <linearGradient id={p + "-edge"} x1="0" y1="0" x2="1" y2="0">
          {stop("0", "light", 0.95)}
          {stop(".5", "mid", 0.45)}
          {stop("1", "dark", 0)}
        </linearGradient>
        <filter id={p + "-b1"} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id={p + "-b2"} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={p + "-b3"} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g transform={flip ? "translate(1200 0) scale(-1 1)" : undefined}>
        <rect width="1200" height="700" style={{ fill: "var(--mfl-sat-dark)" }} />
        <rect width="1200" height="700" fill={"url(#" + p + "-sun)"} />
        <g className="mfl-satin-a">
          <path
            d="M-120 620C160 520 360 420 620 250S1020 20 1320 -60L1320 110C1040 170 820 330 600 470S160 720 -120 800Z"
            fill={"url(#" + p + "-band)"}
            filter={"url(#" + p + "-b1)"}
          />
          <path d="M-60 700C240 560 470 430 700 270S1080 60 1300 0" fill="none" style={ink("light")} strokeOpacity=".6" strokeWidth="7" filter={"url(#" + p + "-b3)"} />
          <path d="M-80 760C230 620 470 500 720 340S1080 130 1310 70" fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="36" filter={"url(#" + p + "-b2)"} />
        </g>
        <g className="mfl-satin-b">
          <path d="M-60 120C40 220 90 380 60 560S20 700 40 760L-60 760Z" fill={"url(#" + p + "-edge)"} filter={"url(#" + p + "-b1)"} />
          <path d="M-20 160C60 260 90 420 64 600" fill="none" style={ink("light")} strokeOpacity=".6" strokeWidth="5" filter={"url(#" + p + "-b3)"} />
        </g>
        <g className="mfl-satin-c">
          <path d="M1240 300C1150 400 1090 520 1080 720L1240 720Z" style={{ fill: "var(--mfl-sat-light)" }} fillOpacity=".5" filter={"url(#" + p + "-b1)"} />
          <path d="M1210 340C1140 430 1100 540 1094 720" fill="none" style={ink("light")} strokeOpacity=".45" strokeWidth="4" filter={"url(#" + p + "-b3)"} />
        </g>
        <rect width="1200" height="700" fill="#000" fillOpacity=".14" />
      </g>
    </svg>
  )
}
