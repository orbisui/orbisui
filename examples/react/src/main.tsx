import { Button } from "@ui-sdk/react/button"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"
import { createRoot } from "react-dom/client"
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
      <section className="demo-row" data-testid="buttons">
        {buttons.map(([label, cls]) => (
          <Button key={label} className={cls || undefined}>
            {label}
          </Button>
        ))}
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
              <Input defaultValue="https://example.com/project" readOnly />
            </Field>
            <div data-slot="row">
              <DialogClose data-variant="solid">Done</DialogClose>
            </div>
            <DialogClose aria-label="Close">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </section>
      <section className="demo-row" data-testid="choices">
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
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Pro plan</h2>
            <p className="card-description">Billed yearly.</p>
          </div>
          <span className="badge badge-secondary">New</span>
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById("root")!).render(<App />)
