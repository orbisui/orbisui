import { render } from "@solidjs/web"
import { Button } from "@ui-sdk/solid/button"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/solid/checkbox"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/solid/dialog"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/solid/field"
import { Input } from "@ui-sdk/solid/input"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/solid/progress"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/solid/radio"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/solid/select"
import { Switch, SwitchThumb } from "@ui-sdk/solid/switch"
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/solid/tabs"
import { For } from "solid-js"
import "./app.css"

// Keep in sync with every other example: the visual tests compare them pixel for pixel.
const buttons = [
  ["Default", ""],
  ["Secondary", "btn-secondary"],
  ["Outline", "btn-outline"],
  ["Ghost", "btn-ghost"],
  ["Destructive", "btn-destructive"],
  ["Extra small", "btn-xs"],
  ["Link", "btn-link"],
  ["Small", "btn-sm"],
  ["Large", "btn-lg btn-outline"],
] as const

function App() {
  return (
    <main>
      <h1>OrbisUI kitchen sink</h1>
      <section class="demo-row" data-testid="buttons">
        <For each={buttons}>{(b) => <Button class={b[1] || undefined}>{b[0]}</Button>}</For>
        <Button disabled>Disabled</Button>
      </section>
      <section data-testid="fields">
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input placeholder="you@example.com" />
          <FieldDescription>We never share it.</FieldDescription>
        </Field>
      </section>
      <section data-testid="dialog">
        <Dialog>
          <DialogTrigger>Share</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <div data-slot="stack">
              <DialogTitle>Share link</DialogTitle>
              <DialogDescription>
                Anyone who has this link will be able to view this.
              </DialogDescription>
            </div>
            <Field>
              <FieldLabel>Link</FieldLabel>
              <Input defaultValue="https://example.com/project" readonly />
            </Field>
            <div data-slot="row">
              <DialogClose data-variant="solid">Done</DialogClose>
            </div>
            <DialogClose aria-label="Close">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </section>
      <section class="demo-row" data-testid="choices">
        <label>
          <Checkbox defaultChecked>
            <CheckboxIndicator />
          </Checkbox>
          Remember me
        </label>
        <RadioGroup defaultValue="email" aria-label="Contact">
          <label>
            <Radio value="email">
              <RadioIndicator />
            </Radio>
            Email
          </label>
          <label>
            <Radio value="sms">
              <RadioIndicator />
            </Radio>
            SMS
          </label>
        </RadioGroup>
        <label>
          <Switch defaultChecked>
            <SwitchThumb />
          </Switch>
          Notifications
        </label>
      </section>
      <section data-testid="select">
        <Select placeholder="Select a role">
          <SelectLabel>Role</SelectLabel>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="viewer">
              Viewer
              <SelectItemIndicator />
            </SelectItem>
            <SelectItem value="editor">
              Editor
              <SelectItemIndicator />
            </SelectItem>
            <SelectItem value="owner">
              Owner
              <SelectItemIndicator />
            </SelectItem>
          </SelectContent>
        </Select>
      </section>
      <section data-testid="tabs">
        <Tabs defaultValue="account">
          <TabsList aria-label="Settings">
            <TabsTab value="account">Account</TabsTab>
            <TabsTab value="password">Password</TabsTab>
            <TabsIndicator />
          </TabsList>
          <TabsPanel value="account">Manage your profile.</TabsPanel>
          <TabsPanel value="password">Choose a new password.</TabsPanel>
        </Tabs>
      </section>
      <section data-testid="progress">
        <Progress value={60}>
          <ProgressLabel>Upload</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      </section>
      <section data-testid="elements">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Pro plan</h2>
            <p class="card-description">Billed yearly.</p>
          </div>
          <span class="badge badge-secondary">New</span>
        </div>
      </section>
    </main>
  )
}

render(() => <App />, document.getElementById("root")!)
