"use client"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@ui-sdk/react/command"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu"
import { Menubar } from "@ui-sdk/react/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@ui-sdk/react/navigation-menu"
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@ui-sdk/react/pagination"
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle"
import { Toolbar, ToolbarButton, ToolbarLink, ToolbarSeparator } from "@ui-sdk/react/toolbar"

export function PaginationDemo() {
  return (
    <Pagination aria-label="Pagination" pageCount={10} defaultPage={4}>
      <PaginationList>
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious aria-label="Previous page" />
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? <PaginationLink page={item} /> : <PaginationEllipsis />}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext aria-label="Next page" />
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  )
}

const MENUS = {
  File: ["New file", "Open file", "Save"],
  Edit: ["Undo", "Redo"],
  View: ["Zoom in", "Zoom out"],
}

export function MenubarDemo() {
  return (
    <Menubar aria-label="Application">
      {Object.entries(MENUS).map(([name, items]) => (
        <Menu key={name}>
          <MenuTrigger>{name}</MenuTrigger>
          <MenuContent>
            {items.map((item) => (
              <MenuItem key={item}>{item}</MenuItem>
            ))}
          </MenuContent>
        </Menu>
      ))}
    </Menubar>
  )
}

const PANELS = {
  guides: ["Guides", ["Introduction", "Install in one line"], ["Theming", "Colors and radius"]],
  parts: ["Components", ["Button", "Every style and size"], ["Dialog", "Centered or full screen"]],
} as const

export function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        {Object.entries(PANELS).map(([value, [label, ...links]]) => (
          <NavigationMenuItem key={value} value={value}>
            <NavigationMenuTrigger>{label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-64 gap-1">
                {links.map(([title, hint]) => (
                  <NavigationMenuLink key={title} href="#usage">
                    <span className="font-medium">{title}</span>
                    <span data-slot="hint">{hint}</span>
                  </NavigationMenuLink>
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink href="#usage">Changelog</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  )
}

export function CommandDemo() {
  return (
    <Command className="max-w-sm">
      <CommandInput aria-label="Search commands" placeholder="Type a command or search…" />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        <CommandGroup>
          <CommandGroupLabel>Suggestions</CommandGroupLabel>
          <CommandItem value="calendar">Calendar</CommandItem>
          <CommandItem value="emoji">Search emoji</CommandItem>
          <CommandItem value="calculator" disabled>
            Calculator
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup>
          <CommandGroupLabel>Settings</CommandGroupLabel>
          <CommandItem value="profile" shortcut="mod+p">
            Profile
          </CommandItem>
          <CommandItem value="billing" shortcut="mod+b">
            Billing
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

export function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting">
      <ToggleGroup aria-label="Style" multiple defaultValue={["bold"]}>
        <Toggle value="bold">Bold</Toggle>
        <Toggle value="italic">Italic</Toggle>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarButton>Undo</ToolbarButton>
      <ToolbarButton disabled>Redo</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarLink href="#usage">History</ToolbarLink>
    </Toolbar>
  )
}
