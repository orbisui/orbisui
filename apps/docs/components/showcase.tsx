"use client"

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog"
import { Button } from "@ui-sdk/react/button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import type { CSSProperties } from "react"

/**
 * A small settings screen made only of UI SDK parts. Layout is inline so the same markup
 * renders on /bare (no OrbisUI) and on the landing page (OrbisUI): the only difference
 * between the two is the stylesheet.
 */
const col: CSSProperties = { display: "flex", flexDirection: "column", gap: 20 }
const row: CSSProperties = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }

export function Showcase() {
  return (
    <div style={{ ...col, padding: "28px 28px 32px", maxWidth: 560, margin: "0 auto" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Project settings</h3>
        <p style={{ margin: 0, fontSize: 14, opacity: 0.7 }}>
          Rename the project, invite people and publish.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        }}
      >
        <Field>
          <FieldLabel>Project name</FieldLabel>
          <Input defaultValue="Apollo" />
          <FieldDescription>Shown on your dashboard.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Domain</FieldLabel>
          <Input defaultValue="apollo" />
          <FieldError match>Add a top-level domain, like .dev</FieldError>
        </Field>
      </div>

      <div style={row}>
        <Button>Save changes</Button>
        <Button className="btn-ghost">Cancel</Button>
        <span style={{ flex: 1 }} />
        <Button className="btn-secondary">Publish</Button>
      </div>

      <div
        style={{
          ...row,
          paddingTop: 16,
          borderTop: "1px solid color-mix(in oklab, currentColor 12%, transparent)",
        }}
      >
        <Dialog>
          <DialogTrigger>Invite people</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <div data-slot="stack">
              <DialogTitle>Invite people</DialogTitle>
              <DialogDescription>
                They'll get an email with a link to join Apollo.
              </DialogDescription>
            </div>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input placeholder="ada@example.com" />
            </Field>
            <div data-slot="row">
              <DialogClose>Cancel</DialogClose>
              <DialogClose data-variant="solid">Send invite</DialogClose>
            </div>
            <DialogClose aria-label="Close">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </DialogClose>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger className="btn-destructive">Delete project</AlertDialogTrigger>
          <AlertDialogBackdrop />
          <AlertDialogContent>
            <div data-slot="stack">
              <AlertDialogTitle>Delete Apollo?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes the project and its deployments for everyone.
              </AlertDialogDescription>
            </div>
            <div data-slot="row">
              <AlertDialogClose>Keep it</AlertDialogClose>
              <AlertDialogClose data-variant="destructive">Delete</AlertDialogClose>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
