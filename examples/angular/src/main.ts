import { Component } from "@angular/core"
import { bootstrapApplication } from "@angular/platform-browser"
import { Button } from "@ui-sdk/angular/button"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/angular/checkbox"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/angular/dialog"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/angular/field"
import { Input } from "@ui-sdk/angular/input"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/angular/progress"
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/angular/radio"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/angular/select"
import { Switch, SwitchThumb } from "@ui-sdk/angular/switch"
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/angular/tabs"
import "./app.css"

@Component({
  selector: "app-root",
  imports: [
    Button,
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
    Field,
    FieldDescription,
    FieldLabel,
    Input,
    Checkbox,
    CheckboxIndicator,
    Progress,
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
    ProgressValue,
    Radio,
    RadioGroup,
    RadioIndicator,
    Select,
    SelectContent,
    SelectItem,
    SelectItemIndicator,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    Switch,
    SwitchThumb,
    Tabs,
    TabsIndicator,
    TabsList,
    TabsPanel,
    TabsTab,
  ],
  template: `
    <main>
      <h1>OrbisUI kitchen sink</h1>
      <section class="demo-row" data-testid="buttons">
        @for (b of buttons; track b[0]) {
          <button uiButton [class]="b[1]">{{ b[0] }}</button>
        }
        <button uiButton disabled>Disabled</button>
      </section>
      <section data-testid="fields">
        <div uiField>
          <label uiFieldLabel>Email</label>
          <input uiInput placeholder="you@example.com" />
          <p uiFieldDescription>We never share it.</p>
        </div>
      </section>
      <section data-testid="dialog">
        <ng-container uiDialog>
          <button uiDialogTrigger>Share</button>
          <div *uiDialogBackdrop></div>
          <div *uiDialogContent>
            <div data-slot="stack">
              <h2 uiDialogTitle>Share link</h2>
              <p uiDialogDescription>Anyone who has this link will be able to view this.</p>
            </div>
            <div uiField>
              <label uiFieldLabel>Link</label>
              <input uiInput defaultValue="https://example.com/project" readonly />
            </div>
            <div data-slot="row">
              <button uiDialogClose data-variant="solid">Done</button>
            </div>
            <button uiDialogClose aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
          </div>
        </ng-container>
      </section>
      <section class="demo-row" data-testid="choices">
        <label>
          <button uiCheckbox defaultChecked><span uiCheckboxIndicator></span></button>
          Remember me
        </label>
        <div uiRadioGroup defaultValue="email" aria-label="Contact">
          <label>
            <button uiRadio value="email"><span uiRadioIndicator></span></button>
            Email
          </label>
          <label>
            <button uiRadio value="sms"><span uiRadioIndicator></span></button>
            SMS
          </label>
        </div>
        <label>
          <button uiSwitch defaultChecked><span uiSwitchThumb></span></button>
          Notifications
        </label>
      </section>
      <section data-testid="select">
        <ng-container uiSelect placeholder="Select a role">
          <div uiSelectLabel>Role</div>
          <button uiSelectTrigger><span uiSelectValue></span></button>
          <div *uiSelectContent>
            <div uiSelectItem value="viewer">Viewer<span uiSelectItemIndicator></span></div>
            <div uiSelectItem value="editor">Editor<span uiSelectItemIndicator></span></div>
            <div uiSelectItem value="owner">Owner<span uiSelectItemIndicator></span></div>
          </div>
        </ng-container>
      </section>
      <section data-testid="tabs">
        <div uiTabs defaultValue="account">
          <div uiTabsList aria-label="Settings">
            <button uiTabsTab value="account">Account</button>
            <button uiTabsTab value="password">Password</button>
            <span uiTabsIndicator></span>
          </div>
          <div uiTabsPanel value="account">Manage your profile.</div>
          <div uiTabsPanel value="password">Choose a new password.</div>
        </div>
      </section>
      <section data-testid="progress">
        <div uiProgress [value]="60">
          <span uiProgressLabel>Upload</span>
          <span uiProgressValue></span>
          <div uiProgressTrack><div uiProgressIndicator></div></div>
        </div>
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
  `,
})
class App {
  // Keep in sync with every other example: the visual tests compare them pixel for pixel.
  buttons = [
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
}

bootstrapApplication(App).catch((err) => console.error(err))
