"use client"

import { useMessages } from "./i18n.tsx"
import { useRef, useState } from "react"
import { CircleAlertIcon, FileIcon, UploadCloudIcon, XIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { Progress } from "./progress.tsx"

export const formatBytes = (bytes: number, locale = "en-US") => {
  const units = ["B", "KB", "MB", "GB"]
  const i = bytes > 0 ? Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024))) : 0
  return `${(bytes / 1024 ** i).toLocaleString(locale, { maximumFractionDigits: 1 })} ${units[i]}`
}

const matches = (file: File, accept?: string) =>
  !accept || accept.split(",").map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? file.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a)

/** Vùng kéo thả file. File sai loại hoặc quá lớn không được nhận và được báo tên. */
export function Dropzone({ onFiles, accept, maxSize, multiple = true, disabled, title, hint, className }: {
  onFiles: (files: File[]) => void
  accept?: string
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  title?: string
  hint?: string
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
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true) }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false) }}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) take([...e.dataTransfer.files]) }}
        className={cn("focus-ring flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-dashed px-6 py-10 text-center transition-colors hover:bg-muted/50 disabled:opacity-50", over && "border-ring bg-primary-soft")}
      >
        <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary"><UploadCloudIcon className="size-6" /></span>
        <span className="font-medium">{title ?? m.dropzone}</span>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </button>
      <input ref={input} type="file" accept={accept} multiple={multiple} className="hidden" onChange={(e) => { take([...(e.target.files ?? [])]); e.target.value = "" }} />
      {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

/** Một file đang tải hoặc đã tải xong. */
export function FileItem({ name, size, progress, error, onRemove }: { name: string; size?: number; progress?: number; error?: string; onRemove?: () => void }) {
  const m = useMessages()
  return (
    <div className="flex w-full items-center gap-3 rounded-2xl border p-3">
      {error ? <CircleAlertIcon className="size-5 shrink-0 text-destructive" /> : <FileIcon className="size-5 shrink-0 text-muted-foreground" />}
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{name}</p>
        <p className={cn("text-xs text-muted-foreground", error && "text-destructive")}>{error ?? (size !== undefined && formatBytes(size, m.tag))}</p>
        {progress !== undefined && progress < 100 && !error && <Progress value={progress} aria-label={m.uploading(name)} className="mt-1.5" />}
      </div>
      {onRemove && <Button variant="ghost" size="icon-sm" aria-label={m.remove(name)} onClick={onRemove}><XIcon /></Button>}
    </div>
  )
}
