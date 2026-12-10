"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
} from "@ui-sdk/react/autocomplete"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
} from "@ui-sdk/react/combobox"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { Listbox, ListboxItem, ListboxItemIndicator } from "@ui-sdk/react/listbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"

const ROLES = [
  ["viewer", "Viewer"],
  ["commenter", "Commenter"],
  ["editor", "Editor"],
  ["owner", "Owner"],
] as const

const FRUITS = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Grape", "Mango", "Peach"]

export function SelectDemo({ className }: { className?: string }) {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Role</FieldLabel>
      <Select placeholder="Select a role" defaultValue="editor">
        <SelectTrigger className={className}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ROLES.map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

export function ComboboxDemo() {
  return (
    <div className="w-full max-w-xs">
      <Combobox>
        <ComboboxLabel>Fruit</ComboboxLabel>
        <ComboboxInput placeholder="Search fruits…" />
        <ComboboxContent>
          <ComboboxList>
            {FRUITS.map((f) => (
              <ComboboxItem key={f} value={f.toLowerCase()}>
                {f}
                <ComboboxItemIndicator />
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export function AutocompleteDemo() {
  return (
    <div className="w-full max-w-xs">
      <Autocomplete>
        <AutocompleteLabel>Fruit</AutocompleteLabel>
        <AutocompleteInput placeholder="Type a fruit…" />
        <AutocompleteContent>
          <AutocompleteList>
            {FRUITS.map((f) => (
              <AutocompleteItem key={f} value={f}>
                {f}
              </AutocompleteItem>
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  )
}

export function ListboxDemo() {
  return (
    <Listbox aria-label="Toppings" defaultValue={["basil"]} multiple>
      {["Basil", "Olive", "Mushroom", "Pepperoni", "Pineapple"].map((t) => (
        <ListboxItem key={t} value={t.toLowerCase()}>
          {t}
          <ListboxItemIndicator />
        </ListboxItem>
      ))}
    </Listbox>
  )
}
