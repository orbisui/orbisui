import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"
import { CODE_THEMES } from "@/lib/code-themes"
import sources from "@/lib/demo-source.json"
import type { DemoName } from "./demos"
import { PreviewFrame } from "./preview-frame"

/** ButtonStylesDemo → button-styles.tsx, OTPInputDemo → otp-input.tsx */
function fileName(name: string) {
  return `${name
    .replace(/Demo$/, "")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()}.tsx`
}

/**
 * A live demo with its code, in Preview and Code tabs as UI SDK's docs show them. The code is
 * the demo's own source (scripts/demo-source.mjs), highlighted on the server.
 */
export async function Preview({ name, className = "" }: { name: DemoName; className?: string }) {
  const source = (sources as Record<string, string>)[name]
  return (
    <PreviewFrame
      name={name}
      className={className}
      file={fileName(name)}
      source={source}
      code={
        source ? (
          <ServerCodeBlock
            lang="tsx"
            code={source.trimEnd()}
            themes={CODE_THEMES}
            codeblock={{
              allowCopy: false,
              "data-line-numbers": true,
              className: "rounded-none border-0 bg-transparent",
            }}
          />
        ) : null
      }
    />
  )
}
