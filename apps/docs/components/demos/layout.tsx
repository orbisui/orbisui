"use client"

import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@ui-sdk/react/carousel"
import { Resizable, ResizableHandle, ResizablePanel } from "@ui-sdk/react/resizable"
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area"
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@ui-sdk/react/timeline"
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "@ui-sdk/react/tree"
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallRow,
  WaterfallRowHeader,
} from "@ui-sdk/react/waterfall"

const SLIDES = [1, 2, 3, 4]

export function CarouselDemo() {
  return (
    <Carousel aria-label="Featured" className="max-w-sm">
      <CarouselViewport>
        <CarouselContent>
          {SLIDES.map((n) => (
            <CarouselItem key={n}>
              <div className="flex h-40 items-center justify-center bg-muted font-semibold text-3xl">
                {n}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious aria-label="Previous slide" />
      <CarouselNext aria-label="Next slide" />
      <CarouselIndicatorGroup aria-label="Choose a slide">
        {SLIDES.map((n) => (
          <CarouselIndicator key={n} page={n} aria-label={`Slide ${n}`} />
        ))}
      </CarouselIndicatorGroup>
    </Carousel>
  )
}

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-48 w-56">
      <ScrollAreaViewport role="region" aria-label="Releases">
        <ScrollAreaContent>
          {Array.from({ length: 24 }, (_, i) => `v0.${24 - i}.0`).map((tag) => (
            <p key={tag} className="border-b py-1.5">
              {tag}
            </p>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical">
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
    </ScrollArea>
  )
}

export function ResizableDemo() {
  return (
    <Resizable className="h-48 max-w-md">
      <ResizablePanel defaultSize={30}>Files</ResizablePanel>
      <ResizableHandle aria-label="Resize files" />
      <ResizablePanel>
        <Resizable orientation="vertical">
          <ResizablePanel>Editor</ResizablePanel>
          <ResizableHandle aria-label="Resize terminal" />
          <ResizablePanel defaultSize={35}>Terminal</ResizablePanel>
        </Resizable>
      </ResizablePanel>
    </Resizable>
  )
}

function Branch({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TreeItem value={value}>
      <TreeItemLabel>
        <TreeItemIndicator />
        <span>{value}</span>
      </TreeItemLabel>
      <TreeGroup>{children}</TreeGroup>
    </TreeItem>
  )
}

const Leaf = ({ value, label }: { value: string; label: string }) => (
  <TreeItem value={value}>
    <TreeItemLabel>{label}</TreeItemLabel>
  </TreeItem>
)

export function TreeDemo() {
  return (
    <Tree aria-label="Files" defaultExpanded={["app"]} defaultValue="app/page.tsx">
      <Branch value="app">
        <Leaf value="app/layout.tsx" label="layout.tsx" />
        <Leaf value="app/page.tsx" label="page.tsx" />
      </Branch>
      <Branch value="components">
        <Leaf value="components/button.tsx" label="button.tsx" />
      </Branch>
      <Leaf value="package.json" label="package.json" />
    </Tree>
  )
}

const EVENTS = [
  ["Deployed to production", "2:32 PM", "Version 2.4.1 is live.", "complete"],
  ["Checks running", "2:20 PM", "312 tests and the size budget.", "current"],
  ["Announce the release", "Later", "Post the changelog.", "upcoming"],
] as const

export function TimelineDemo() {
  return (
    <Timeline aria-label="Release" className="w-full max-w-xs">
      {EVENTS.map(([title, time, description, status]) => (
        <TimelineItem key={title} status={status}>
          <TimelineMarker />
          <TimelineConnector />
          <TimelineTitle>{title}</TimelineTitle>
          <TimelineTime>{time}</TimelineTime>
          <TimelineDescription>{description}</TimelineDescription>
        </TimelineItem>
      ))}
    </Timeline>
  )
}

const REQUESTS = [
  { value: "document", label: "/", start: 0, duration: 182 },
  { value: "styles", label: "app.css", start: 190, duration: 96 },
  { value: "script", label: "app.js", start: 192, duration: 410 },
  { value: "user", label: "api/user", start: 610, duration: 240 },
]

export function WaterfallDemo() {
  return (
    <Waterfall aria-label="Network requests" items={REQUESTS} defaultValue="script">
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>Name</WaterfallColumnHeader>
        <WaterfallColumnHeader>Time</WaterfallColumnHeader>
        <WaterfallColumnHeader aria-label="Timeline">
          <WaterfallAxis maxTicks={4} />
        </WaterfallColumnHeader>
      </WaterfallHeaderRow>
      {REQUESTS.map((request) => (
        <WaterfallRow key={request.value} value={request.value}>
          <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
          <WaterfallCell>{request.duration} ms</WaterfallCell>
          <WaterfallBar />
        </WaterfallRow>
      ))}
    </Waterfall>
  )
}
