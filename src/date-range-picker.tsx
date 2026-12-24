"use client"

import { useMessages } from "./i18n.tsx"
import { useState } from "react"
import type { DateRange } from "react-day-picker"
import { CalendarIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { Calendar } from "./calendar.tsx"
import { cn } from "./cn.ts"
import { Popover, PopoverContent, PopoverTrigger } from "./popover.tsx"

export type { DateRange }

const back = (days: number): DateRange => { const to = new Date(); const from = new Date(); from.setDate(to.getDate() - days); return { from, to } }
const PRESETS = [1, 7, 30, 90]

export function DateRangePicker({ value, onChange, className }: { value?: DateRange; onChange: (value?: DateRange) => void; className?: string }) {
  const m = useMessages()
  const [open, setOpen] = useState(false)
  const day = (d: Date) => d.toLocaleDateString(m.tag)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" className={cn("justify-start", !value?.from && "text-muted-foreground", className)} />}>
        <CalendarIcon />
        {value?.from ? `${day(value.from)} – ${value.to ? day(value.to) : "…"}` : m.pickRange}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <div className="flex flex-wrap gap-1">
          {PRESETS.map((days) => <Button key={days} size="sm" variant="secondary" onClick={() => { onChange(back(days - 1)); setOpen(false) }}>{days === 1 ? m.presetToday : m.presetDays(days)}</Button>)}
        </div>
        <Calendar mode="range" selected={value} onSelect={onChange} className="w-full" />
      </PopoverContent>
    </Popover>
  )
}
