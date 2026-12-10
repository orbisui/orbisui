"use client"

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar"
import { Button } from "@ui-sdk/react/button"
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible"
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/react/meter"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress"
import { Separator } from "@ui-sdk/react/separator"
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  toast,
} from "@ui-sdk/react/toast"

function SettingsTabs({ line = false }: { line?: boolean }) {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList aria-label="Settings" data-variant={line ? "line" : undefined}>
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="password">Password</TabsTab>
        <TabsTab value="billing">Billing</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="account">Manage your profile and preferences.</TabsPanel>
      <TabsPanel value="password">Choose a new password.</TabsPanel>
      <TabsPanel value="billing">Update your plan and payment method.</TabsPanel>
    </Tabs>
  )
}

export const TabsDemo = () => <SettingsTabs />
export const TabsLineDemo = () => <SettingsTabs line />

const FAQ = [
  [
    "classes",
    "Do I need classes?",
    "No. Every part is styled by its data-slot. Classes only pick variants.",
  ],
  [
    "frameworks",
    "Which frameworks?",
    "React, Vue, Svelte, Solid, Angular and Web Components, from one stylesheet.",
  ],
  [
    "themes",
    "Can I use my shadcn theme?",
    "Yes. OrbisUI uses shadcn/ui's token names, so theme CSS pastes in unchanged.",
  ],
] as const

export function AccordionDemo({ className }: { className?: string }) {
  return (
    <Accordion className={`w-full max-w-md ${className ?? ""}`} defaultValue={["classes"]}>
      {FAQ.map(([value, q, a]) => (
        <AccordionItem key={value} value={value}>
          <AccordionHeader>
            <AccordionTrigger>{q}</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>{a}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export function CollapsibleDemo() {
  return (
    <Collapsible className="w-full max-w-xs">
      <CollapsibleTrigger>Order details</CollapsibleTrigger>
      <CollapsiblePanel>
        <ul className="mt-2 grid gap-1 ps-2 text-muted-foreground">
          <li>2 × Linen shirt</li>
          <li>1 × Canvas tote</li>
        </ul>
      </CollapsiblePanel>
    </Collapsible>
  )
}

export function SeparatorDemo() {
  return (
    <div className="w-full max-w-xs text-sm">
      <p className="font-medium">Hollis Grant</p>
      <p className="text-muted-foreground">Designs the billing flows.</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3">
        <span>Profile</span>
        <Separator orientation="vertical" />
        <span>Projects</span>
        <Separator orientation="vertical" />
        <span>Settings</span>
      </div>
    </div>
  )
}

export function ProgressDemo() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Progress value={64}>
        <ProgressLabel>Uploading</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <Progress value={null}>
        <ProgressLabel>Preparing</ProgressLabel>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </div>
  )
}

export function MeterDemo() {
  return (
    <Meter value={72} className="w-full max-w-sm">
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  )
}

export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar>
        <AvatarImage src="/avatars/ada.svg" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar data-size="lg">
        <AvatarFallback>HG</AvatarFallback>
      </Avatar>
      <Avatar className="rounded-lg after:rounded-lg">
        <AvatarFallback className="rounded-lg">MK</AvatarFallback>
      </Avatar>
      <div data-slot="avatar-group">
        {["AL", "HG", "MK"].map((i) => (
          <Avatar key={i}>
            <AvatarFallback>{i}</AvatarFallback>
          </Avatar>
        ))}
        <div data-slot="avatar-group-count">+4</div>
      </div>
    </div>
  )
}

export function ToastDemo() {
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button
          className="btn-outline"
          onClick={() => toast("Event created", { description: "Friday at 10:00 AM" })}
        >
          Show toast
        </Button>
        <Button
          className="btn-outline"
          onClick={() =>
            toast("Couldn't publish", {
              type: "error",
              description: "Check the domain and try again.",
            })
          }
        >
          Error
        </Button>
      </div>
      <ToastRegion>
        {() => (
          <Toast>
            <ToastTitle />
            <ToastClose aria-label="Dismiss" />
            <ToastDescription />
          </Toast>
        )}
      </ToastRegion>
    </>
  )
}
