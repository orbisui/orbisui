import { defineConfig, devices } from "@playwright/test"
import { active } from "./frameworks"

export default defineConfig({
  testDir: ".",
  testMatch: "*.spec.ts",
  fullyParallel: false,
  reporter: [["list"]],
  // One baseline per screenshot for every framework, so any drift between them fails.
  // PNGs are regenerated from React on each run (`pnpm baseline`); contract .txt files are committed.
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  use: {
    ...devices["Desktop Chrome"],
    channel: process.env.CI ? undefined : "chrome",
    viewport: { width: 900, height: 700 },
    colorScheme: "light",
  },
  projects: active.map((f, i) => ({
    name: f.name,
    use: { baseURL: `http://localhost:${f.port}` },
    // React writes the baselines; every other framework compares against them.
    dependencies: i === 0 || active[0].name !== "react" ? [] : ["react"],
  })),
  webServer: active.map((f) => ({
    command: `pnpm --filter example-${f.name} build && pnpm --filter example-${f.name} preview`,
    port: f.port,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  })),
})
