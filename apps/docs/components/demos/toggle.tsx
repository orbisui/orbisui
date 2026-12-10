"use client"

import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control"
import { Toggle, ToggleGroup, ToggleIcon } from "@ui-sdk/react/toggle"
import { BoldIcon, GridIcon, ItalicIcon, ListIcon, StarIcon, UnderlineIcon } from "./icons"

export function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Star" defaultPressed>
        <ToggleIcon>
          <StarIcon />
        </ToggleIcon>
      </Toggle>
      <Toggle className="toggle-outline">
        <ToggleIcon>
          <StarIcon />
        </ToggleIcon>
        Favorite
      </Toggle>
    </div>
  )
}

export function ToggleGroupDemo() {
  return (
    <ToggleGroup aria-label="Text style" defaultValue={["bold"]} multiple>
      <Toggle value="bold" aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle value="italic" aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle value="underline" aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
    </ToggleGroup>
  )
}

export function SegmentedControlDemo() {
  return (
    <SegmentedControl aria-label="View" defaultValue="list">
      <SegmentedControlIndicator />
      <SegmentedControlItem value="list">
        <ListIcon />
        List
      </SegmentedControlItem>
      <SegmentedControlItem value="grid">
        <GridIcon />
        Grid
      </SegmentedControlItem>
      <SegmentedControlItem value="board">Board</SegmentedControlItem>
    </SegmentedControl>
  )
}
