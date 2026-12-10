"use client"

import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@ui-sdk/react/color-picker"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
} from "@ui-sdk/react/file-input"
import {
  ImageCropper,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from "@ui-sdk/react/image-cropper"
import { TokenInput, TokenInputEditor } from "@ui-sdk/react/token-input"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from "@ui-sdk/react/trigger-menu"

const PRESETS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#0ea5e9", "#6366f1", "#a855f7"]

export function ColorPickerDemo() {
  return (
    <ColorPicker aria-label="Brand color" defaultValue="#0ea5e9">
      <ColorPickerArea>
        <ColorPickerAreaThumb />
      </ColorPickerArea>
      <ColorPickerSlider channel="hue">
        <ColorPickerSliderThumb />
      </ColorPickerSlider>
      <ColorPickerSlider channel="alpha">
        <ColorPickerSliderThumb />
      </ColorPickerSlider>
      <ColorPickerInput aria-label="Hex" />
      <ColorPickerSwatches aria-label="Presets">
        {PRESETS.map((preset) => (
          <ColorPickerSwatchItem key={preset} value={preset} />
        ))}
      </ColorPickerSwatches>
    </ColorPicker>
  )
}

export function FileInputDemo() {
  return (
    <FileInput name="attachments" multiple>
      <FileInputDropzone>
        <p>Drag and drop files here</p>
        <FileInputTrigger>Browse files</FileInputTrigger>
      </FileInputDropzone>
      <FileInputList aria-label="Files">
        <FileInputItem>
          {({ file }) => (
            <>
              <span className="truncate">{file.name}</span>
              <FileInputItemRemove aria-label={`Remove ${file.name}`} />
            </>
          )}
        </FileInputItem>
      </FileInputList>
    </FileInput>
  )
}

/** A drawn landscape, so the demo needs no image file. */
const PHOTO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='640' height='420'><rect width='640' height='420' fill='#7dd3fc'/><circle cx='480' cy='110' r='55' fill='#fde68a'/><path d='M0 420 220 160 420 420Z' fill='#334155'/><path d='M200 420 440 220 640 420Z' fill='#475569'/></svg>",
)}`

export function ImageCropperDemo() {
  return (
    <ImageCropper aria-label="Cover photo" src={PHOTO} aspectRatio={16 / 9} className="max-w-sm">
      <ImageCropperViewport>
        <ImageCropperImage alt="Mountains under a low sun" />
        <ImageCropperSelection>
          <ImageCropperGrid />
        </ImageCropperSelection>
        {(["nw", "ne", "sw", "se"] as const).map((position) => (
          <ImageCropperHandle key={position} position={position} />
        ))}
      </ImageCropperViewport>
      <ImageCropperZoom />
    </ImageCropper>
  )
}

export function TokenInputDemo() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Prompt</FieldLabel>
      <TokenInput
        defaultValue={["Explain ", { type: "file", value: "routes", label: "routes.ts" }, " to me"]}
      >
        <TokenInputEditor />
      </TokenInput>
    </Field>
  )
}

const PEOPLE = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "ines", label: "Inès Moreau" },
  { value: "kofi", label: "Kofi Mensah" },
]

export function TriggerMenuDemo() {
  return (
    <TriggerMenu triggers={[{ char: "@", type: "mention", items: PEOPLE }]}>
      <div className="w-full max-w-sm">
        <TriggerMenuInput aria-label="Message" placeholder="Type @ to mention someone…" />
      </div>
      <TriggerMenuContent>
        <TriggerMenuEmpty>No one found</TriggerMenuEmpty>
        <TriggerMenuList>
          {() =>
            PEOPLE.map((person) => (
              <TriggerMenuItem key={person.value} value={person.value} label={person.label}>
                {person.label}
              </TriggerMenuItem>
            ))
          }
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}
