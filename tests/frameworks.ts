/** Every example app, its port, and how it is served. React is the baseline the others match. */
export const frameworks = [
  { name: "react", port: 5101 },
  { name: "vue", port: 5102 },
  { name: "svelte", port: 5103 },
  { name: "solid", port: 5104 },
  { name: "angular", port: 5105 },
  { name: "web", port: 5106 },
] as const

export const only = (process.env.FRAMEWORKS ?? "").split(",").filter(Boolean)
export const active = frameworks.filter((f) => !only.length || only.includes(f.name))
