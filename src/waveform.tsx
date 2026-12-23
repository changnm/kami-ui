"use client"

import { useMemo, useRef } from "react"
import { cn } from "./cn.ts"

/** Số giả ngẫu nhiên theo chuỗi: cùng một bài luôn vẽ ra cùng một dạng sóng. */
function seeded(seed: string) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

// Vẽ theo tên bài, không giải mã file âm thanh (CORS của máy chủ media thường chặn việc đó).
function barsOf(seed: string, count: number) {
  const random = seeded(seed)
  let previous = 0.5
  return Array.from({ length: count }, (_, i) => {
    previous = previous * 0.55 + random() * 0.45
    const envelope = 0.65 + 0.35 * Math.sin((i / count) * Math.PI)
    return Math.min(1, Math.max(0.18, previous * 1.5 * envelope))
  })
}

/** Thanh thời gian dạng sóng: bấm hoặc kéo để tua, phím mũi tên để nhích. `progress` từ 0 đến 1. */
export function Waveform({ seed, progress, onSeek, label, disabled, count = 56, className }: {
  seed: string
  progress: number
  onSeek: (ratio: number) => void
  label: string
  disabled?: boolean
  count?: number
  className?: string
}) {
  const bars = useMemo(() => barsOf(seed, count), [seed, count])
  const dragging = useRef(false)
  const clamp = (n: number) => Math.min(1, Math.max(0, n))
  const seekFrom = (element: HTMLElement, x: number) => {
    const box = element.getBoundingClientRect()
    if (box.width) onSeek(clamp((x - box.left) / box.width))
  }
  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-disabled={disabled}
      onPointerDown={(e) => {
        if (disabled) return
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        seekFrom(e.currentTarget, e.clientX)
      }}
      onPointerMove={(e) => dragging.current && seekFrom(e.currentTarget, e.clientX)}
      onPointerUp={() => { dragging.current = false }}
      onPointerCancel={() => { dragging.current = false }}
      onKeyDown={(e) => {
        const step = e.key === "ArrowRight" ? 0.03 : e.key === "ArrowLeft" ? -0.03 : 0
        if (disabled || !step) return
        e.preventDefault()
        onSeek(clamp(progress + step))
      }}
      className={cn("focus-ring flex h-16 w-full min-w-0 cursor-pointer touch-none items-center gap-px overflow-hidden sm:gap-[3px] rounded-lg select-none aria-disabled:cursor-default", className)}
    >
      {bars.map((height, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ height: `${height * 100}%` }}
          className={cn("min-w-px flex-1 rounded-full transition-colors duration-150", i < Math.round(progress * count) ? "bg-primary shadow-[0_0_10px] shadow-brand/40" : "bg-foreground/20")}
        />
      ))}
    </div>
  )
}
