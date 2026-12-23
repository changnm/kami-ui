"use client"

/* Chọn mẫu slide: lưới thẻ, điều hướng bằng phím mũi tên như radio. */
import { useMessages } from "./i18n.tsx"
import type { ReactNode } from "react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { CheckIcon } from "lucide-react"
import { cn } from "./cn.ts"

export type SlideTemplate = { id: string; name: string; description?: string; colors?: string[]; cover: ReactNode }

export function TemplatePicker({ templates, value, onValueChange, className }: { templates: readonly SlideTemplate[]; value?: string; onValueChange: (id: string) => void; className?: string }) {
  const m = useMessages()
  return (
    <RadioGroup aria-label={m.slideTemplates} value={value ?? ""} onValueChange={(v) => onValueChange(v as string)} className={cn("grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-3", className)}>
      {templates.map((t) => (
        <Radio.Root key={t.id} value={t.id} aria-label={t.name} className="group/template focus-ring relative cursor-pointer overflow-hidden rounded-2xl border-2 bg-card text-left transition-colors hover:border-primary/50 data-checked:border-primary">
          <span aria-hidden inert className="pointer-events-none block">{t.cover}</span>
          <Radio.Indicator className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow"><CheckIcon className="size-4" /></Radio.Indicator>
          <span className="flex items-center gap-2 border-t px-3 py-2">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{t.name}</span>
              {t.description && <span className="block truncate text-xs text-muted-foreground">{t.description}</span>}
            </span>
            {t.colors && (
              <span aria-hidden className="flex shrink-0 -space-x-1">
                {t.colors.map((c, i) => <span key={i} className="size-3.5 rounded-full ring-2 ring-card" style={{ background: c }} />)}
              </span>
            )}
          </span>
        </Radio.Root>
      ))}
    </RadioGroup>
  )
}
