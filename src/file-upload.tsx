"use client"

import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { CircleAlertIcon, CloudUploadIcon, XIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { FileTypeIcon } from "./file-type-icon.tsx"
import { Progress } from "./progress.tsx"

export const formatBytes = (bytes: number, locale = "en-US") => {
  const units = ["B", "KB", "MB", "GB"]
  const i = bytes > 0 ? Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024))) : 0
  return `${(bytes / 1024 ** i).toLocaleString(locale, { maximumFractionDigits: 1 })} ${units[i]}`
}

const matches = (file: File, accept?: string) =>
  !accept || accept.split(",").map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? file.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a)

// Nhiều Dropzone cùng lúc thì chỉ cái gắn sau cùng nhận file thả ngoài khung.
const screenZones: symbol[] = []

/** Bắt file thả ở bất cứ đâu trên màn hình. Trả về true khi đang có file được kéo vào cửa sổ. */
function useScreenDrop(enabled: boolean, onDrop: (files: File[]) => void) {
  const [dragging, setDragging] = useState(false)
  const drop = useRef(onDrop)
  drop.current = onDrop
  useEffect(() => {
    if (!enabled) return
    const id = Symbol()
    screenZones.push(id)
    // Bỏ qua kéo thả không phải file (đổi thứ tự slide, bôi đen chữ).
    const mine = (e: DragEvent) => screenZones.at(-1) === id && Boolean(e.dataTransfer?.types.includes("Files"))
    const over = (e: DragEvent) => { if (mine(e)) { e.preventDefault(); setDragging(true) } }
    const leave = (e: DragEvent) => { if (!e.relatedTarget) setDragging(false) }
    const end = (e: DragEvent) => {
      setDragging(false)
      // Vùng thả khác (ô soạn tin, một Dropzone) đã nhận thì thôi.
      if (!mine(e) || e.defaultPrevented) return
      e.preventDefault()
      drop.current([...e.dataTransfer!.files])
    }
    window.addEventListener("dragenter", over)
    window.addEventListener("dragover", over)
    window.addEventListener("dragleave", leave)
    window.addEventListener("drop", end)
    return () => {
      screenZones.splice(screenZones.indexOf(id), 1)
      setDragging(false)
      window.removeEventListener("dragenter", over)
      window.removeEventListener("dragover", over)
      window.removeEventListener("dragleave", leave)
      window.removeEventListener("drop", end)
    }
  }, [enabled])
  return dragging
}

/** Vùng kéo thả file, nhận cả file thả ngoài khung. File sai loại hoặc quá lớn không được nhận và được báo tên. */
export function Dropzone({ onFiles, accept, maxSize, multiple = true, disabled, title, hint, screen = true, className }: {
  onFiles: (files: File[]) => void
  accept?: string
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  title?: string
  hint?: string
  screen?: boolean
  className?: string
}) {
  const m = useMessages()
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [error, setError] = useState("")
  const take = (list: File[]) => {
    const picked = multiple ? list : list.slice(0, 1)
    const ok = picked.filter((f) => matches(f, accept) && (!maxSize || f.size <= maxSize))
    const bad = picked.filter((f) => !ok.includes(f))
    setError(bad.length ? m.rejected(bad.map((f) => f.name).join(", ")) : "")
    if (ok.length) onFiles(ok)
  }
  const dragging = useScreenDrop(screen && !disabled, take)
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false) }}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) take([...e.dataTransfer.files]) }}
        className={cn("focus-ring flex w-full flex-col items-center justify-center rounded-md border border-dashed bg-accent p-4 text-center shadow-xs transition-[color,background-color,opacity] hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50", (over || dragging) && "border-primary/10 bg-primary/5 dark:bg-primary/10")}
      >
        <CloudUploadIcon className={cn("mb-2 size-8 text-primary transition-transform", (over || dragging) && "scale-110 motion-safe:animate-bounce")} />
        <span className="font-medium">{title ?? m.addAttachment}</span>
        <span className="text-sm text-muted-foreground">{hint ?? m.dropzone}</span>
      </button>
      <input ref={input} type="file" accept={accept} multiple={multiple} className="hidden" onChange={(e) => { take([...(e.target.files ?? [])]); e.target.value = "" }} />
      {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
      {dragging && createPortal(
        <div className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-background/50 backdrop-blur-xs">
          <CloudUploadIcon className="size-12 text-primary motion-safe:animate-bounce" />
          <div className="flex flex-col gap-2 px-4 text-center">
            <p className="text-xl font-semibold">{title ?? m.addAttachment}</p>
            <p className="text-muted-foreground">{m.dropAnywhere}</p>
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}

/** Một file đang tải hoặc đã tải xong. */
export function FileItem({ name, size, progress, error, onRemove }: { name: string; size?: number; progress?: number; error?: string; onRemove?: () => void }) {
  const m = useMessages()
  return (
    <div className="flex w-full items-center gap-3 rounded-2xl border p-3">
      {error ? <CircleAlertIcon className="size-5 shrink-0 text-destructive" /> : <FileTypeIcon name={name} className="size-9" />}
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className={cn("text-xs text-muted-foreground", error && "text-destructive")}>{error ?? (size !== undefined && formatBytes(size, m.tag))}</p>
        {progress !== undefined && progress < 100 && !error && <Progress value={progress} aria-label={m.uploading(name)} className="mt-1.5" />}
      </div>
      {onRemove && <Button variant="ghost" size="icon-sm" aria-label={m.remove(name)} onClick={onRemove}><XIcon /></Button>}
    </div>
  )
}
