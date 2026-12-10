import { Step, Steps } from "fumadocs-ui/components/steps"
import * as TabsComponents from "fumadocs-ui/components/tabs"
import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"
import { Catalog } from "@/components/catalog"
import { Preview } from "@/components/preview"
import { Usage } from "@/components/usage"

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...TabsComponents,
    Catalog,
    Preview,
    Usage,
    Step,
    Steps,
    ...components,
  }
}

export const useMDXComponents = getMDXComponents
