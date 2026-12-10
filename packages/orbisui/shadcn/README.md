# shadcn/ui sources

Unmodified copies of shadcn/ui's style files, which `scripts/build.ts` compiles onto UI SDK's parts. Don't edit them: run the sync script to update them.

| File | From [shadcn-ui/ui](https://github.com/shadcn-ui/ui) |
| --- | --- |
| `styles/style-*.css` | `apps/v4/registry/styles/` |
| `tailwind.css` | `packages/shadcn/src/tailwind.css` (the `shadcn/tailwind.css` the styles import) |
| `LICENSE.md` | `LICENSE.md` (MIT) |

Commit: `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`

To update to a newer commit:

```bash
pnpm --filter orbisui sync:shadcn <commit>
pnpm --filter orbisui build && pnpm --filter orbisui test
```

Then review the diff of this folder and the test output, and update the commit above.
