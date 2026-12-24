"use client"

import { cn } from "./cn.ts"

/** A short row of choices where exactly one is picked. Scrolls sideways when it does not fit. */
export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onValueChange,
  className,
}: {
  label: string
  value: T
  options: { value: T; label: React.ReactNode }[]
  onValueChange: (value: T) => void
  className?: string
}) {
  return (
    <div role="group" aria-label={label} data-slot="segmented-control" className={cn("flex w-fit max-w-full gap-1 overflow-x-auto rounded-control bg-muted p-1", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onValueChange(option.value)}
          className={cn(
            "focus-ring h-8 shrink-0 rounded-control px-3 text-sm font-medium whitespace-nowrap",
            option.value === value ? "bg-background text-foreground " : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
