import dynamic from "next/dynamic"
import type React from "react"
import * as button from "./button"
import * as choice from "./choice"
import * as dates from "./dates"
import * as dialog from "./dialog"
import * as disclosure from "./disclosure"
import * as elements from "./elements"
import * as formControls from "./form-controls"
import * as input from "./input"
import * as layout from "./layout"
import * as media from "./media"
import * as navigation from "./navigation"
import * as overlays from "./overlays"
import * as pickers from "./pickers"
import * as toggle from "./toggle"

/** Every demo an MDX page can show with <Preview name="…" />. */
export const demos = {
  ButtonDemo: button.ButtonDemo,
  ButtonVariantsDemo: button.ButtonVariantsDemo,
  ButtonSizesDemo: button.ButtonSizesDemo,
  ButtonIconDemo: button.ButtonIconDemo,
  ButtonStatesDemo: button.ButtonStatesDemo,
  InputDemo: input.InputDemo,
  FieldDemo: input.FieldDemo,
  DialogDemo: dialog.DialogDemo,
  AlertDialogDemo: dialog.AlertDialogDemo,
  CheckboxDemo: choice.CheckboxDemo,
  RadioDemo: choice.RadioDemo,
  SwitchDemo: choice.SwitchDemo,
  TextareaDemo: formControls.TextareaDemo,
  PasswordInputDemo: formControls.PasswordInputDemo,
  NumberInputDemo: formControls.NumberInputDemo,
  SliderDemo: formControls.SliderDemo,
  LabelDemo: formControls.LabelDemo,
  ToggleDemo: toggle.ToggleDemo,
  ToggleGroupDemo: toggle.ToggleGroupDemo,
  SegmentedControlDemo: toggle.SegmentedControlDemo,
  SelectDemo: () => pickers.SelectDemo({}),
  ComboboxDemo: pickers.ComboboxDemo,
  AutocompleteDemo: pickers.AutocompleteDemo,
  ListboxDemo: pickers.ListboxDemo,
  PopoverDemo: overlays.PopoverDemo,
  TooltipDemo: overlays.TooltipDemo,
  HoverCardDemo: overlays.HoverCardDemo,
  MenuDemo: overlays.MenuDemo,
  DrawerDemo: overlays.DrawerDemo,
  DrawerSideDemo: overlays.DrawerSideDemo,
  TabsDemo: disclosure.TabsDemo,
  TabsLineDemo: disclosure.TabsLineDemo,
  AccordionDemo: () => disclosure.AccordionDemo({}),
  CollapsibleDemo: disclosure.CollapsibleDemo,
  SeparatorDemo: disclosure.SeparatorDemo,
  ProgressDemo: disclosure.ProgressDemo,
  MeterDemo: disclosure.MeterDemo,
  AvatarDemo: disclosure.AvatarDemo,
  ToastDemo: disclosure.ToastDemo,
  CardDemo: elements.CardDemo,
  CardSmallDemo: elements.CardSmallDemo,
  BadgeDemo: elements.BadgeDemo,
  AlertDemo: elements.AlertDemo,
  TableDemo: elements.TableDemo,
  KbdDemo: elements.KbdDemo,
  SkeletonDemo: elements.SkeletonDemo,
  SkeletonCardDemo: elements.SkeletonCardDemo,
  SpinnerDemo: elements.SpinnerDemo,
  ThemeGalleryDemo: elements.ThemeGalleryDemo,
  // Loaded on demand: it brings every style's CSS, which no other page needs.
  StylesDemo: dynamic(() => import("./styles").then((m) => m.StylesDemo)),
  CalendarDemo: dates.CalendarDemo,
  CalendarRangeDemo: dates.CalendarRangeDemo,
  DatePickerDemo: dates.DatePickerDemo,
  DateInputDemo: dates.DateInputDemo,
  TimeInputDemo: dates.TimeInputDemo,
  OTPInputDemo: dates.OTPInputDemo,
  RatingDemo: dates.RatingDemo,
  PaginationDemo: navigation.PaginationDemo,
  MenubarDemo: navigation.MenubarDemo,
  NavigationMenuDemo: navigation.NavigationMenuDemo,
  CommandDemo: navigation.CommandDemo,
  ToolbarDemo: navigation.ToolbarDemo,
  CarouselDemo: layout.CarouselDemo,
  ScrollAreaDemo: layout.ScrollAreaDemo,
  ResizableDemo: layout.ResizableDemo,
  TreeDemo: layout.TreeDemo,
  TimelineDemo: layout.TimelineDemo,
  WaterfallDemo: layout.WaterfallDemo,
  ColorPickerDemo: media.ColorPickerDemo,
  FileInputDemo: media.FileInputDemo,
  ImageCropperDemo: media.ImageCropperDemo,
  TokenInputDemo: media.TokenInputDemo,
  TriggerMenuDemo: media.TriggerMenuDemo,
} satisfies Record<string, React.ComponentType>

export type DemoName = keyof typeof demos
