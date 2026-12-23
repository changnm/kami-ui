"use client"

/* Điều khiển nhỏ cho trình sửa: mức thu phóng, chọn cỡ bảng. */
import { useMessages } from "./i18n.tsx"
import { useState } from "react"
import { MaximizeIcon, MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"

export function ZoomControl({ value, onValueChange, min = 0.25, max = 2, step = 0.1, onFit, className }: {
  /** 1 là 100%. */
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  onFit?: () => void
  className?: string
}) {
  const m = useMessages()
  const set = (next: number) => onValueChange(Math.min(max, Math.max(min, Math.round(next * 100) / 100)))
  return (
    <div role="group" aria-label={m.zoom} className={cn("flex items-center gap-0.5", className)}>
      <Button variant="ghost" size="icon-sm" aria-label={m.zoomOut} disabled={value <= min} onClick={() => set(value - step)}><MinusIcon /></Button>
      <Button variant="ghost" size="sm" className="w-16 tabular-nums" aria-label={m.zoomReset(Math.round(value * 100))} onClick={() => set(1)}>{Math.round(value * 100)}%</Button>
      <Button variant="ghost" size="icon-sm" aria-label={m.zoomIn} disabled={value >= max} onClick={() => set(value + step)}><PlusIcon /></Button>
      {onFit && <Button variant="ghost" size="icon-sm" aria-label={m.zoomFit} onClick={onFit}><MaximizeIcon /></Button>}
    </div>
  )
}

export function TableSizePicker({ onSelect, rows = 8, columns = 8, className }: { onSelect: (size: { rows: number; columns: number }) => void; rows?: number; columns?: number; className?: string }) {
  const m = useMessages()
  const [hover, setHover] = useState({ rows: 0, columns: 0 })
  return (
    <div className={cn("flex w-fit flex-col gap-2", className)} onPointerLeave={() => setHover({ rows: 0, columns: 0 })}>
      <span className="text-sm font-medium">{hover.rows ? m.tableSize(hover.rows, hover.columns) : m.pickTableSize}</span>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${columns}, 1.25rem)` }}>
        {Array.from({ length: rows * columns }, (_, i) => {
          const size = { rows: Math.floor(i / columns) + 1, columns: (i % columns) + 1 }
          const on = size.rows <= hover.rows && size.columns <= hover.columns
          return <button key={i} type="button" aria-label={m.tableSize(size.rows, size.columns)} onPointerEnter={() => setHover(size)} onFocus={() => setHover(size)} onClick={() => onSelect(size)} className={cn("focus-ring size-5 rounded-[4px] border", on ? "border-primary bg-primary/25" : "bg-muted")} />
        })}
      </div>
    </div>
  )
}
