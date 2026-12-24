"use client"

import { ChevronRightIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { cn } from "./cn.ts"
import { Dialog, DialogContent, DialogTitle } from "./dialog.tsx"

export interface SettingsItem<T extends string = string> {
  id: T
  label: string
  icon?: React.ReactNode
}

/**
 * Account or settings dialog: sections on the left (a scrolling strip on phones), content on the right,
 * full screen on phones. Fully controlled, so the app decides what to do with unsaved changes or Escape.
 */
export function SettingsDialog<T extends string>({
  open,
  onOpenChange,
  title,
  items,
  value,
  onValueChange,
  children,
  className,
}: {
  open: boolean
  onOpenChange: React.ComponentProps<typeof Dialog>["onOpenChange"]
  /** Read by screen readers. */
  title: string
  items: SettingsItem<T>[]
  value: T
  onValueChange: (value: T) => void
  children: React.ReactNode
  className?: string
}) {
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    nav.current?.querySelector("[aria-current=page]")?.scrollIntoView({ inline: "nearest", block: "nearest" })
  }, [value, open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "flex h-[min(46rem,calc(100dvh-2rem))] flex-col gap-0 overflow-hidden p-0 sm:max-w-[min(64rem,calc(100vw-2rem))] md:flex-row",
          "max-sm:h-dvh max-sm:max-w-none max-sm:rounded-none",
          className,
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <nav ref={nav} aria-label={title} className="flex shrink-0 gap-1 overflow-x-auto bg-muted/50 p-3 max-md:pr-12 md:w-60 md:flex-col md:p-4">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === value ? "page" : undefined}
              onClick={() => onValueChange(item.id)}
              className={cn(
                "focus-ring flex h-10 shrink-0 items-center gap-3 rounded-xl px-3 text-sm font-medium whitespace-nowrap [&_svg]:size-4",
                item.id === value ? "bg-foreground/8 text-foreground" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
              )}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          <div key={value} className="@container mx-auto w-full max-w-3xl px-5 py-6 md:px-10 md:py-9">{children}</div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/** Heading of a section. Give `parent` and `onBack` for a form inside a section: "Security › Change email". */
export function SettingsTitle({ children, parent, onBack }: { children: React.ReactNode; parent?: string; onBack?: () => void }) {
  return (
    <h2 data-slot="settings-title" className="mb-6 flex flex-wrap items-center gap-1 pr-8 text-xl font-semibold tracking-tight">
      {parent && (
        <>
          <button type="button" onClick={onBack} className="focus-ring rounded-md text-muted-foreground hover:text-foreground">{parent}</button>
          <ChevronRightIcon aria-hidden className="size-5 text-muted-foreground" />
        </>
      )}
      <span>{children}</span>
    </h2>
  )
}

/** A block of related settings. */
export function SettingsGroup({ title, description, children, className }: { title?: string; description?: string; children: React.ReactNode; className?: string }) {
  return (
    <section data-slot="settings-group" className={cn("rounded-2xl bg-muted/50 p-5", className)}>
      {title && (
        <header className="mb-4">
          <h3 className="text-base font-semibold">{title}</h3>
          {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
        </header>
      )}
      {children}
    </section>
  )
}
