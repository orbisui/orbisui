import { Tab, Tabs } from "fumadocs-ui/components/tabs"
import { DynamicCodeBlock } from "@/components/code-block"
import usage from "@/lib/usage.json"

const FRAMEWORKS = [
  ["react", "React"],
  ["vue", "Vue"],
  ["svelte", "Svelte"],
  ["solid", "Solid"],
  ["angular", "Angular"],
  ["web", "Web Components"],
] as const

type Snippet = { lang: string; code: string }
type Component = keyof typeof usage

/**
 * The component's usage example in all six frameworks, copied from the docs inside each
 * UI SDK adapter by scripts/usage.mjs. No OrbisUI classes needed: the parts are styled as is.
 */
export function Usage({ component }: { component: Component }) {
  const snippets = usage[component] as Record<string, Snippet>
  const present = FRAMEWORKS.filter(([fw]) => snippets[fw])
  return (
    <Tabs groupId="framework" persist items={present.map(([, label]) => label)}>
      {present.map(([fw, label]) => (
        <Tab key={fw} value={label}>
          <DynamicCodeBlock lang={snippets[fw].lang} code={snippets[fw].code} />
        </Tab>
      ))}
    </Tabs>
  )
}
