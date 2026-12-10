import { parseEmphasis } from "@/lib/utils"

/**
 * Renders a string as block lines ("\n" breaks) with *asterisk* words muted.
 * Used by the headline, the hero info text, the features title and the CTA.
 */
export function Lines({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split("\n").map((line, li) => (
        <span className={"mfl-line " + className} key={li}>
          {parseEmphasis(line).map((seg, si) => (
            <span key={si} className={seg.muted ? "mfl-mute" : undefined}>
              {seg.text}
            </span>
          ))}
        </span>
      ))}
    </>
  )
}
