"use client"

import { Button } from "@ui-sdk/react/button"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { ToggleGroup, Toggle as ToggleItem } from "@ui-sdk/react/toggle"
import { useState } from "react"
import "./styles.css"

const STYLES = ["vega", "nova", "luma", "lyra", "maia", "mira", "rhea", "sera"] as const
type Style = (typeof STYLES)[number]

/** The same card in one style. `data-style` is a docs-only switch; apps pick one style. */
function StyleCard({ style }: { style: Style }) {
  return (
    <div data-style={style} className="card w-full max-w-sm">
      <div className="card-header">
        <div className="card-title">Invite your team</div>
        <p className="card-description">
          <code>style: {style};</code>
        </p>
      </div>
      <div className="card-content grid gap-4">
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input placeholder="ada@example.com" />
        </Field>
        <Progress value={64}>
          <ProgressLabel>Seats used</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <Slider defaultValue={40}>
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
              <SliderThumb aria-label={`${style} seats`} />
            </SliderTrack>
          </SliderControl>
        </Slider>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2">
            <Checkbox defaultChecked>
              <CheckboxIndicator />
            </Checkbox>
            Admin
          </label>
          <label className="flex items-center gap-2">
            <Switch defaultChecked>
              <SwitchThumb />
            </Switch>
            Notify
          </label>
        </div>
      </div>
      <div className="card-footer justify-end">
        <Button className="btn-outline">Cancel</Button>
        <Button>Send invite</Button>
      </div>
    </div>
  )
}

export function StylesDemo() {
  const [style, setStyle] = useState<Style>("vega")
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <ToggleGroup
        aria-label="Style"
        value={[style]}
        onValueChange={(v: string[]) => v[0] && setStyle(v[0] as Style)}
        className="flex flex-wrap justify-center gap-1"
      >
        {STYLES.map((s) => (
          <ToggleItem key={s} value={s} className="btn-sm capitalize">
            {s}
          </ToggleItem>
        ))}
      </ToggleGroup>
      <StyleCard style={style} />
    </div>
  )
}
