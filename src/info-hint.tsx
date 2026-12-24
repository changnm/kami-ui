"use client"

import { InfoIcon } from "lucide-react"
import { cn } from "./cn.ts"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip.tsx"

/** A label with an ⓘ that explains it. Needs `KamiProvider`. */
export function InfoHint({ label, hint, className }: { label: React.ReactNode; hint: React.ReactNode; className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger type="button" data-slot="info-hint" className={cn("focus-ring inline-flex w-fit cursor-help items-center gap-1 rounded text-xs text-muted-foreground", className)}>
        {label}
        <InfoIcon className="size-3" aria-hidden />
      </TooltipTrigger>
      <TooltipContent>{hint}</TooltipContent>
    </Tooltip>
  )
}
