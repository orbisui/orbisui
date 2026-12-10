"use client"

import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"

export function InputDemo() {
  return <Input placeholder="you@example.com" aria-label="Email" className="max-w-sm" />
}

export function FieldDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input placeholder="you@example.com" />
        <FieldDescription>We never share it.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Username</FieldLabel>
        <Input defaultValue="ab" />
        <FieldError match>Use at least 3 characters.</FieldError>
      </Field>
    </div>
  )
}
