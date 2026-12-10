"use client"

import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar"
import { DateInput } from "@ui-sdk/react/date-input"
import * as picker from "@ui-sdk/react/date-picker"
import { Field, FieldLabel } from "@ui-sdk/react/field"
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/react/otp-input"
import { Rating, RatingItem } from "@ui-sdk/react/rating"
import { TimeInput } from "@ui-sdk/react/time-input"

function Month({ range = false }: { range?: boolean }) {
  return (
    <Calendar
      aria-label={range ? "Stay" : "Date"}
      mode={range ? "range" : "single"}
      defaultValue={range ? ["2026-12-08", "2026-12-12"] : "2026-12-16"}
    >
      <CalendarPrevious />
      <CalendarHeading />
      <CalendarNext />
      <CalendarGrid>
        <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
        <CalendarWeeks>{(cell) => <CalendarDay value={cell.date} />}</CalendarWeeks>
      </CalendarGrid>
    </Calendar>
  )
}

export const CalendarDemo = () => <Month />
export const CalendarRangeDemo = () => <Month range />

export function DatePickerDemo() {
  return (
    <picker.DatePicker defaultValue="2026-12-16">
      <div data-slot="row">
        <picker.DatePickerInput aria-label="Due date" />
        <picker.DatePickerTrigger aria-label="Open calendar" />
      </div>
      <picker.DatePickerContent>
        <picker.CalendarPrevious />
        <picker.CalendarHeading />
        <picker.CalendarNext />
        <picker.CalendarGrid>
          <picker.CalendarWeekdays>
            {(index) => <picker.CalendarWeekday index={index} />}
          </picker.CalendarWeekdays>
          <picker.CalendarWeeks>
            {(cell) => <picker.CalendarDay value={cell.date} />}
          </picker.CalendarWeeks>
        </picker.CalendarGrid>
      </picker.DatePickerContent>
    </picker.DatePicker>
  )
}

export function DateInputDemo() {
  return (
    <Field>
      <FieldLabel>Start date</FieldLabel>
      <DateInput defaultValue="2026-12-02" />
    </Field>
  )
}

export function TimeInputDemo() {
  return (
    <Field>
      <FieldLabel>Start time</FieldLabel>
      <TimeInput defaultValue="09:30" />
    </Field>
  )
}

export function OTPInputDemo() {
  return (
    <OTPInput maxLength={6} aria-label="Verification code" defaultValue="428">
      <OTPInputGroup>
        {[0, 1, 2].map((i) => (
          <OTPInputSlot key={i} index={i} />
        ))}
      </OTPInputGroup>
      <OTPInputSeparator />
      <OTPInputGroup>
        {[3, 4, 5].map((i) => (
          <OTPInputSlot key={i} index={i} />
        ))}
      </OTPInputGroup>
    </OTPInput>
  )
}

const Stars = ({ className, value = 3.5 }: { className?: string; value?: number }) => (
  <Rating aria-label="Rating" defaultValue={value} step={0.5} className={className}>
    <RatingItem />
  </Rating>
)

export const RatingDemo = () => <Stars />
