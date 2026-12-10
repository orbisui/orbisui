"use client"

import { Button } from "@ui-sdk/react/button"

export function ButtonDemo() {
  return <Button>Button</Button>
}

export function ButtonVariantsDemo() {
  return (
    <>
      <Button>Default</Button>
      <Button className="btn-secondary">Secondary</Button>
      <Button className="btn-destructive">Destructive</Button>
      <Button className="btn-outline">Outline</Button>
      <Button className="btn-ghost">Ghost</Button>
      <Button className="btn-link">Link</Button>
    </>
  )
}

export function ButtonSizesDemo() {
  return (
    <>
      <Button className="btn-xs">Extra small</Button>
      <Button className="btn-sm">Small</Button>
      <Button>Default</Button>
      <Button className="btn-lg">Large</Button>
    </>
  )
}

const Plus = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export function ButtonIconDemo() {
  return (
    <>
      <Button aria-label="Add" className="btn-outline btn-icon-xs">
        <Plus />
      </Button>
      <Button aria-label="Add" className="btn-outline btn-icon-sm">
        <Plus />
      </Button>
      <Button aria-label="Add" className="btn-outline">
        <Plus />
      </Button>
      <Button aria-label="Add" className="btn-outline btn-icon-lg">
        <Plus />
      </Button>
      <Button>
        <Plus /> With icon
      </Button>
    </>
  )
}

export function ButtonStatesDemo() {
  return (
    <>
      <Button disabled>Disabled</Button>
      <Button onClick={() => new Promise((r) => setTimeout(r, 2000))}>Save (pending for 2s)</Button>
    </>
  )
}
