import { defineConfig, defineDocs, frontmatterSchema } from "fumadocs-mdx/config"

export const docs = defineDocs({
  dir: "content/docs",
  docs: { schema: frontmatterSchema },
})

export default defineConfig({
  mdxOptions: {
    // The same syntax themes as ui-sdk's docs, and as lib/code-themes.ts.
    rehypeCodeOptions: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
    },
  },
})
