"use client"

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion"

const FAQ: [string, string, string][] = [
  [
    "tailwind",
    "Why a Tailwind plugin?",
    'Because Tailwind compiles it into your own CSS. Only the variant classes you use ship, Tailwind\'s prefixes work on them (md:btn-lg, hover:btn-soft), theme colors become utilities like bg-primary, and include trims whole components. You configure it in CSS, next to @import "tailwindcss". It needs Tailwind CSS v4.1 or newer.',
  ],
  [
    "shadcn",
    "Can I use my shadcn/ui or tweakcn theme?",
    "Yes. OrbisUI reads the same variables (--primary, --muted, --ring and the rest), so a theme from either editor pastes in unchanged. Set themes to 'light --default, dark' with it, so dark mode follows the .dark class. The default light and dark themes are shadcn/ui's own values.",
  ],
  [
    "styles",
    "Does it have shadcn/ui's newer styles?",
    "Yes, all eight: vega (the default), nova, luma, lyra, maia, mira, rhea and sera. Set one with style: nova on the plugin. Styles only set shape and density, so any theme works with any style.",
  ],
  [
    "coverage",
    "Which UI SDK components are styled?",
    "Every one that renders parts, 54 in all. Seven class-based elements (card, badge, alert, table, kbd, skeleton, spinner) cover what UI SDK has no behavior for.",
  ],
  [
    "conflicts",
    "Will it fight my own CSS?",
    "No. Every rule has zero specificity and sits in an earlier cascade layer, so any class or utility you add wins without !important.",
  ],
  [
    "custom",
    "How do I change how one component looks?",
    "Add a variant class (btn-outline, input-sm), set one of its tokens (--btn-h, --choice-c), or add Tailwind utilities. To change everything at once, change the theme's tokens.",
  ],
  [
    "ready",
    "Is it ready for production?",
    "It's v0.1, and UI SDK itself is in beta, so names may still change. CI runs nightly against UI SDK's newest beta to catch renamed parts early.",
  ],
]

export function Faq() {
  return (
    <Accordion className="w-full" defaultValue={["tailwind"]}>
      {FAQ.map(([value, q, a]) => (
        <AccordionItem key={value} value={value}>
          <AccordionHeader>
            <AccordionTrigger>{q}</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>
            <p className="pb-1 text-muted-foreground leading-relaxed">{a}</p>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
