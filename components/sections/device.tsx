import { PETAL } from "./icons"

export function Device({ uid, pulse }: { uid: string; pulse: number }) {
  const p = uid + "-dev"
  return (
    <svg className="mfl-svg mfl-device-svg" viewBox="0 0 320 320" width={320} height={320} aria-hidden="true">
      <defs>
        <linearGradient id={p + "-face"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".04" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
        <radialGradient id={p + "-sheen"} cx=".28" cy=".22" r=".7">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={p + "-side"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".05" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={p + "-led"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--mfl-glow)" stopOpacity="0" />
          <stop offset=".55" stopColor="var(--mfl-glow)" stopOpacity=".95" />
          <stop offset=".8" stopColor="#fff6e0" stopOpacity="1" />
          <stop offset="1" stopColor="var(--mfl-glow)" stopOpacity=".2" />
        </linearGradient>
        <filter id={p + "-blur"} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={p + "-soft"} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <g transform="rotate(-14 160 160)">
        {/* thickness: the same body pushed down and shaded */}
        <rect x="46" y="58" width="228" height="228" rx="76" fill="var(--mfl-device)" />
        <rect x="46" y="58" width="228" height="228" rx="76" fill={"url(#" + p + "-side)"} />
        {/* the light ring leaking out under the lid */}
        <g key={pulse} className="mfl-led">
          <path d="M270 150Q276 262 168 280" fill="none" stroke={"url(#" + p + "-led)"} strokeWidth="14" strokeLinecap="round" filter={"url(#" + p + "-blur)"} />
          <path d="M268 160Q270 258 172 276" fill="none" stroke={"url(#" + p + "-led)"} strokeWidth="3.4" strokeLinecap="round" />
        </g>
        {/* lid */}
        <rect x="46" y="44" width="228" height="228" rx="76" fill="var(--mfl-device)" />
        <rect x="46" y="44" width="228" height="228" rx="76" fill={"url(#" + p + "-face)"} />
        <rect x="46" y="44" width="228" height="228" rx="76" fill={"url(#" + p + "-sheen)"} />
        <rect x="47" y="45" width="226" height="226" rx="75" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" />
        {/* the debossed mark */}
        <g transform="translate(160 158) scale(2.1) translate(-12 -12)" filter={"url(#" + p + "-soft)"} opacity=".55">
          <g fill="#fff" transform="translate(.5 .7)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <path key={a} d={PETAL} transform={"rotate(" + a + " 12 12)"} />
            ))}
          </g>
        </g>
        <g transform="translate(160 158) scale(2.1) translate(-12 -12)" fill="#000" fillOpacity=".42" stroke="#000" strokeOpacity=".42" strokeWidth="1.4" strokeLinejoin="round">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path key={a} d={PETAL} transform={"rotate(" + a + " 12 12)"} />
          ))}
        </g>
      </g>
    </svg>
  )
}
