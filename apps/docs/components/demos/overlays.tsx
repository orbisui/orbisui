"use client"

import { Button } from "@ui-sdk/react/button"
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/react/drawer"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/react/hover-card"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@ui-sdk/react/menu"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip"
import { XIcon } from "./dialog"
import { LogOutIcon, SettingsIcon, UserIcon } from "./icons"

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger>Share</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Share this document</PopoverTitle>
        <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
        <div className="mt-2 flex justify-end">
          <PopoverClose className="btn-sm">Done</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function TooltipDemo() {
  return (
    <div className="flex gap-3">
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Anyone with the link can view</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger aria-label="Settings">
          <SettingsIcon />
        </TooltipTrigger>
        <TooltipContent>Settings</TooltipContent>
      </Tooltip>
    </div>
  )
}

export function HoverCardDemo() {
  return (
    <p className="text-sm">
      Reviewed by{" "}
      <HoverCard>
        <HoverCardTrigger href="#" className="font-medium underline underline-offset-4">
          @hollis
        </HoverCardTrigger>
        <HoverCardContent>
          <p className="font-semibold">Hollis Grant</p>
          <p className="text-muted-foreground">Design engineer on the payments team.</p>
        </HoverCardContent>
      </HoverCard>
    </p>
  )
}

export function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger>Account</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuGroupLabel>Signed in as ada@example.com</MenuGroupLabel>
          <MenuItem value="profile">
            <UserIcon />
            Profile
            <MenuShortcut>⇧⌘P</MenuShortcut>
          </MenuItem>
          <MenuItem value="settings">
            <SettingsIcon />
            Settings
            <MenuShortcut>⌘,</MenuShortcut>
          </MenuItem>
        </MenuGroup>
        <MenuCheckboxItem value="beta" defaultChecked>
          <MenuItemIndicator keepMounted />
          Beta features
        </MenuCheckboxItem>
        <MenuSeparator />
        <MenuItem value="logout" destructive>
          <LogOutIcon />
          Log out
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger>Open filters</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerDescription>Narrow down the results.</DrawerDescription>
        <p className="text-muted-foreground">Drag the sheet down, or press Escape, to close it.</p>
        <div className="flex justify-end gap-2">
          <DrawerClose>Cancel</DrawerClose>
          <DrawerClose data-variant="solid">Apply</DrawerClose>
        </div>
        <DrawerClose aria-label="Close">
          <XIcon />
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  )
}

export function DrawerSideDemo() {
  return (
    <Drawer side="right">
      <DrawerTrigger>Open from the side</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerTitle>Settings</DrawerTitle>
        <DrawerDescription>Change how the project behaves.</DrawerDescription>
        <Button className="btn-outline self-start">Reset</Button>
        <DrawerClose aria-label="Close">
          <XIcon />
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  )
}
