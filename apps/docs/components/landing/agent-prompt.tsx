import { CopyButton } from "./copy"

export const AGENT_PROMPT = `Set up OrbisUI (https://github.com/orbisui/orbisui) in this project:
1. Install the \`orbisui\` package with this project's package manager.
2. Find the global CSS file that imports Tailwind CSS v4 (\`@import "tailwindcss"\`).
   Put \`@layer ui-sdk;\` on the line before that import, and \`@plugin "orbisui";\` after it.
   If the project has no Tailwind CSS v4 yet, set it up first with its official guide for this framework.
3. Remove any import of \`@ui-sdk/core/web.css\`.
4. Optional: list only the UI SDK components this project imports in the plugin:
   \`@plugin "orbisui" { include: button, dialog, input; }\`.
Don't add wrapper components: OrbisUI styles UI SDK's parts directly.`

export function AgentPrompt() {
  return (
    <div className="relative overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-xs text-zinc-400">prompt.txt</span>
        <CopyButton
          text={AGENT_PROMPT}
          label="Copy prompt"
          className="text-zinc-300 hover:bg-white/10 hover:text-zinc-50"
        />
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-zinc-300">
        {AGENT_PROMPT}
      </pre>
    </div>
  )
}
