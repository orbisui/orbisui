"use client"

import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"

function Check({
  className,
  label,
  ...props
}: { className?: string; label: string } & Record<string, unknown>) {
  return (
    <label>
      <Checkbox className={className} {...props}>
        <CheckboxIndicator />
      </Checkbox>
      {label}
    </label>
  )
}

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Check label="Accept terms and conditions" defaultChecked />
      <Check label="Send me product updates" />
      <Check label="Select all" defaultChecked="indeterminate" />
      <Check label="Disabled" disabled />
    </div>
  )
}

export function RadioDemo() {
  return (
    <Field>
      <FieldLabel>Shipping speed</FieldLabel>
      <RadioGroup defaultValue="standard">
        {[
          ["standard", "Standard, 4–6 days"],
          ["express", "Express, 1–2 days"],
          ["pickup", "Pick up in store"],
        ].map(([value, label]) => (
          <label key={value}>
            <Radio value={value}>
              <RadioIndicator />
            </Radio>
            {label}
          </label>
        ))}
      </RadioGroup>
    </Field>
  )
}

function Toggle({
  className,
  label,
  ...props
}: { className?: string; label: string } & Record<string, unknown>) {
  return (
    <label>
      <Switch className={className} {...props}>
        <SwitchThumb />
      </Switch>
      {label}
    </label>
  )
}

export function SwitchDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Toggle label="Airplane mode" />
      <Toggle label="Wi-Fi" defaultChecked />
      <Toggle label="Disabled" disabled />
    </div>
  )
}
