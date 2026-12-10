"use client"

import {
  type DynamicCodeblockProps,
  DynamicCodeBlock as FumadocsDynamicCodeBlock,
} from "fumadocs-ui/components/dynamic-codeblock"
import { CODE_THEMES } from "@/lib/code-themes"

/** A client-highlighted code block in the site's syntax themes. */
export function DynamicCodeBlock(props: DynamicCodeblockProps) {
  return <FumadocsDynamicCodeBlock options={{ themes: CODE_THEMES }} {...props} />
}
