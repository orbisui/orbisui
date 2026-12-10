"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { Label } from "@ui-sdk/react/label"
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input"
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@ui-sdk/react/password-input"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider"
import { Textarea } from "@ui-sdk/react/textarea"

export function TextareaDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Message</FieldLabel>
      <Textarea placeholder="Type your message here…" />
      <FieldDescription>It grows as you type.</FieldDescription>
    </Field>
  )
}

export function PasswordInputDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput name="password">
        <PasswordInputControl placeholder="At least 12 characters" />
        <PasswordInputToggle aria-label="Show password" />
      </PasswordInput>
    </Field>
  )
}

export function NumberInputDemo() {
  return (
    <NumberInput defaultValue={2} min={0} className="w-40">
      <FieldLabel>Quantity</FieldLabel>
      <NumberInputGroup>
        <NumberInputDecrement aria-label="Decrease" />
        <NumberInputControl />
        <NumberInputIncrement aria-label="Increase" />
      </NumberInputGroup>
    </NumberInput>
  )
}

function Volume({ className, label }: { className?: string; label: string }) {
  return (
    <Slider defaultValue={60} className={className}>
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb aria-label={label} />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}

export function SliderDemo() {
  return (
    <div className="w-full max-w-sm">
      <Volume label="Volume" />
    </div>
  )
}

export function LabelDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="label-demo-name">Display name</Label>
      <Input id="label-demo-name" placeholder="Ada Lovelace" />
    </div>
  )
}
