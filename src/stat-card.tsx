"use client"

import { useMessages } from "./i18n.tsx"
import type { ReactNode } from "react"
import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"
import { cn } from "./cn.ts"
import { Skeleton } from "./skeleton.tsx"

/** Một con số tổng quan. `change` là phần trăm so với kỳ trước. */
export function StatCard({ label, value, change, icon, loading, className }: { label: string; value: ReactNode; change?: number; icon?: ReactNode; loading?: boolean; className?: string }) {
  const m = useMessages()
  const down = change !== undefined && change < 0
  return (
    <div className={cn("flex w-full flex-col gap-2 rounded-3xl border bg-card p-5 text-left", className)}>
      <div className="flex items-center justify-between text-muted-foreground"><span>{label}</span><span className="[&_svg]:size-4">{icon}</span></div>
      {loading ? <Skeleton className="h-9 w-28" /> : <p className="text-3xl font-bold tracking-tight tabular-nums">{value}</p>}
      {change !== undefined && !loading && (
        <p className={cn("flex items-center gap-1 text-xs font-medium", down ? "text-destructive" : "text-primary")}>
          {down ? <TrendingDownIcon className="size-3.5" /> : <TrendingUpIcon className="size-3.5" />}
          {change > 0 && "+"}{change}% {m.vsPrevious}
        </p>
      )}
    </div>
  )
}
