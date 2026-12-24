"use client"

import { useEffect, useRef, useState } from "react"
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, CopyIcon, DownloadIcon, ExternalLinkIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { Dialog, DialogContent, DialogTitle } from "./dialog.tsx"
import { useMessages } from "./i18n.tsx"

export type PreviewImage = { url: string; name?: string }

const MAX_ZOOM = 4

const save = (href: string, name: string) => {
  const a = document.createElement("a")
  a.href = href
  a.download = name
  a.target = "_blank"
  a.rel = "noopener"
  a.click()
}

/** Tải file về máy. Link khác nguồn mà chặn CORS thì mở ở tab mới. */
export async function downloadFile(url: string, name: string) {
  if (!url.startsWith("http")) return save(url, name)
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(res.statusText)
    const local = URL.createObjectURL(await res.blob())
    save(local, name)
    // Thu hồi ngay thì Firefox và Safari có lúc chưa kịp tải.
    setTimeout(() => URL.revokeObjectURL(local), 1000)
  } catch {
    save(url, name)
  }
}

// Clipboard chỉ nhận PNG, ảnh định dạng khác vẽ lại qua canvas.
const toPng = async (url: string) => {
  const blob = await (await fetch(url)).blob()
  if (blob.type === "image/png") return blob
  const local = URL.createObjectURL(blob)
  try {
    const image = new Image()
    image.src = local
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    canvas.getContext("2d")!.drawImage(image, 0, 0)
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob((png) => (png ? resolve(png) : reject(new Error("toBlob"))), "image/png"))
  } finally {
    URL.revokeObjectURL(local)
  }
}

// Mở SVG dạng blob: hay data: ở tab riêng thì script trong file chạy với quyền của app.
const canOpen = (url: string, name?: string) => /^https?:|^\//.test(url) || (url.startsWith("blob:") && !/\.svg$/i.test(name ?? ""))

/** Xem ảnh toàn màn: phóng to, kéo, lật qua nhiều ảnh, sao chép, tải về. */
export function ImagePreview({ images, open, onOpenChange, index: start = 0 }: {
  images: readonly PreviewImage[]
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Ảnh hiện đầu tiên khi mở. */
  index?: number
}) {
  const m = useMessages()
  const [index, setIndex] = useState(start)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [copied, setCopied] = useState(false)
  const drag = useRef<{ x: number; y: number } | null>(null)

  const show = (next: number) => { setIndex(next); setZoom(1); setPan({ x: 0, y: 0 }); setCopied(false) }
  const scale = (by: number) => {
    const next = Math.min(MAX_ZOOM, Math.max(1, zoom + by))
    setZoom(next)
    if (next === 1) setPan({ x: 0, y: 0 })
  }
  useEffect(() => { if (open) show(start) }, [open, start])

  const image = images[Math.min(index, images.length - 1)]
  if (!image) return null
  const name = image.name ?? `${index + 1}/${images.length}`
  const many = images.length > 1

  const copy = () => {
    // Đưa promise vào ClipboardItem để Safari không chặn vì đã ra khỏi thao tác bấm.
    navigator.clipboard.write([new ClipboardItem({ "image/png": toPng(image.url) })]).then(
      () => { setCopied(true); setTimeout(() => setCopied(false), 1500) },
      () => toast.error(m.copyFailed),
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="image-preview"
        className="flex h-[min(46rem,calc(100dvh-2rem))] flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" && index > 0) show(index - 1)
          else if (e.key === "ArrowRight" && index < images.length - 1) show(index + 1)
          else if (e.key === "+" || e.key === "=") scale(0.5)
          else if (e.key === "-") scale(-0.5)
        }}
      >
        <DialogTitle className="truncate border-b py-4 pr-12 pl-5">{name}</DialogTitle>
        <div
          className={cn("relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden bg-muted/40", zoom > 1 && "cursor-grab active:cursor-grabbing")}
          onWheel={(e) => scale(e.deltaY < 0 ? 0.25 : -0.25)}
          onDoubleClick={() => scale(zoom > 1 ? -MAX_ZOOM : 1)}
          onPointerDown={(e) => {
            if (zoom === 1 || (e.target as HTMLElement).closest("button")) return
            drag.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => { if (drag.current) setPan({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }) }}
          onPointerUp={() => { drag.current = null }}
          onPointerCancel={() => { drag.current = null }}
        >
          <img
            src={image.url}
            alt={name}
            draggable={false}
            className="max-h-full max-w-full select-none object-contain motion-safe:transition-[scale] motion-safe:duration-200"
            style={{ scale: zoom, translate: `${pan.x}px ${pan.y}px` }}
          />
          {many && (
            <>
              <Button variant="outline" size="icon" className="absolute left-2 bg-popover" aria-label={m.previous} disabled={index === 0} onClick={() => show(index - 1)}><ChevronLeftIcon /></Button>
              <Button variant="outline" size="icon" className="absolute right-2 bg-popover" aria-label={m.next} disabled={index === images.length - 1} onClick={() => show(index + 1)}><ChevronRightIcon /></Button>
            </>
          )}
        </div>
        {many && (
          <div className="flex shrink-0 justify-center-safe gap-2 overflow-x-auto border-t p-2">
            {images.map((other, i) => (
              <button key={i} type="button" aria-label={other.name ?? `${i + 1}/${images.length}`} aria-current={i === index} onClick={() => show(i)} className={cn("focus-ring size-12 shrink-0 overflow-hidden rounded-lg border-2 border-transparent opacity-60 hover:opacity-100", i === index && "border-primary opacity-100")}>
                <img src={other.url} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        )}
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-1 border-t p-2">
          <Button variant="ghost" size="icon-sm" aria-label={m.zoomOut} disabled={zoom === 1} onClick={() => scale(-0.5)}><ZoomOutIcon /></Button>
          <span className="w-12 text-center text-xs tabular-nums text-muted-foreground">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon-sm" aria-label={m.zoomIn} disabled={zoom === MAX_ZOOM} onClick={() => scale(0.5)}><ZoomInIcon /></Button>
          {typeof ClipboardItem !== "undefined" && (
            <Button variant="ghost" size="icon-sm" aria-label={copied ? m.copied : m.copy} onClick={copy}>{copied ? <CheckIcon /> : <CopyIcon />}</Button>
          )}
          <Button variant="ghost" size="icon-sm" aria-label={m.download} onClick={() => downloadFile(image.url, image.name ?? "image")}><DownloadIcon /></Button>
          {canOpen(image.url, image.name) && (
            <Button variant="ghost" size="icon-sm" aria-label={m.openNewTab} onClick={() => window.open(image.url, "_blank", "noopener")}><ExternalLinkIcon /></Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
