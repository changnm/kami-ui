"use client"

import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { Code2Icon, DownloadIcon, EyeIcon, Maximize2Icon, Minimize2Icon, XIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { CopyButton, Highlighted } from "./code-block.tsx"
import { Spinner } from "./spinner.tsx"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group.tsx"

export type Artifact = {
  id: string
  title: string
  /** `html` và `svg` xem trước được sẵn; loại khác cần `renderPreview`. */
  type: string
  content: string
  /** Đang được sinh ra. */
  streaming?: boolean
}

const EXTENSION: Record<string, string> = { html: "html", svg: "svg", markdown: "md", react: "tsx", code: "txt" }

/** Thẻ artifact trong tin nhắn, bấm để mở khung xem. */
export function ArtifactCard({ artifact, active, onOpen }: { artifact: Artifact; active?: boolean; onOpen: () => void }) {
  const m = useMessages()
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-pressed={active}
      className={cn("group/artifact focus-ring flex h-20 w-full max-w-md items-stretch justify-between overflow-hidden rounded-2xl border bg-card text-left transition-colors hover:border-brand/40 hover:bg-primary-soft/40", active && "border-brand/50 bg-primary-soft/60")}
    >
      <span className="flex min-w-0 flex-col justify-center gap-1 px-4">
        <span className="truncate text-sm font-semibold">{artifact.title}</span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase">
          {artifact.streaming && <Spinner className="size-3" />}
          {artifact.streaming ? m.generating : artifact.type}
        </span>
      </span>
      {/* Tờ giấy nghiêng hiện vài dòng đầu của nội dung. */}
      <span aria-hidden="true" className="relative mr-5 w-24 shrink-0">
        <span className="absolute inset-x-0 top-4 h-24 rotate-6 overflow-hidden rounded-lg bg-foreground p-2 font-mono text-[0.35rem] leading-tight break-all whitespace-pre-wrap text-background shadow-md transition-transform duration-300 group-hover/artifact:scale-105 group-hover/artifact:rotate-3">
          {artifact.content.slice(0, 260)}
        </span>
      </span>
    </button>
  )
}

/** Khung xem một artifact: xem trước hoặc code, sao chép, tải về, phóng to, đóng. */
export function ArtifactPanel({ artifact, onClose, maximized, onToggleMaximize, renderPreview, actions, className }: {
  artifact: Artifact
  onClose?: () => void
  maximized?: boolean
  onToggleMaximize?: () => void
  /** Cách xem trước cho loại khác html/svg (ví dụ markdown). Trả về undefined thì dùng mặc định. */
  renderPreview?: (artifact: Artifact) => ReactNode
  /** Nút riêng của app, ví dụ chia sẻ. */
  actions?: ReactNode
  className?: string
}) {
  const m = useMessages()
  const [view, setView] = useState<"preview" | "code">("preview")
  const code = useRef<HTMLDivElement>(null)
  const custom = renderPreview?.(artifact)
  const previewable = !artifact.streaming && (artifact.type === "html" || artifact.type === "svg" || custom !== undefined)
  const shown = previewable ? view : "code"

  useEffect(() => setView("preview"), [artifact.id])
  // Đang sinh ra thì bám theo dòng cuối.
  useEffect(() => {
    const pre = code.current?.querySelector("pre")
    if (artifact.streaming && pre) pre.scrollTop = pre.scrollHeight
  }, [artifact.content, artifact.streaming])

  const download = () => {
    const url = URL.createObjectURL(new Blob([artifact.content], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = `${artifact.title.replace(/[\\/:*?"<>|]+/g, "-") || "artifact"}.${EXTENSION[artifact.type] ?? "txt"}`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section aria-label={artifact.title} className={cn("flex h-full min-h-0 w-full flex-col bg-background text-left", className)}>
      <header className="flex h-12 shrink-0 items-center gap-1 border-b pr-2 pl-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{artifact.title}</h2>
        <ToggleGroup size="sm" aria-label={m.viewMode} value={[shown]} onValueChange={(v) => v[0] && setView(v[0] as "preview" | "code")}>
          <ToggleGroupItem value="preview" aria-label={m.preview} disabled={!previewable}><EyeIcon /></ToggleGroupItem>
          <ToggleGroupItem value="code" aria-label={m.viewCode}><Code2Icon /></ToggleGroupItem>
        </ToggleGroup>
        {actions}
        <CopyButton text={artifact.content} />
        <Button variant="ghost" size="icon-sm" aria-label={m.download} disabled={artifact.streaming} onClick={download}><DownloadIcon /></Button>
        {onToggleMaximize && <Button variant="ghost" size="icon-sm" className="max-md:hidden" aria-label={maximized ? m.shrink : m.expand} onClick={onToggleMaximize}>{maximized ? <Minimize2Icon /> : <Maximize2Icon />}</Button>}
        {onClose && <Button variant="ghost" size="icon-sm" aria-label={m.close} onClick={onClose}><XIcon /></Button>}
      </header>
      <div className="min-h-0 flex-1">
        {shown === "code" ? (
          <div ref={code} className="h-full"><Highlighted code={artifact.content} lineNumbers className="h-full" /></div>
        ) : custom !== undefined ? (
          <div className="h-full overflow-auto p-4">{custom}</div>
        ) : artifact.type === "svg" ? (
          // Qua <img> nên script trong SVG không chạy.
          <div className="grid h-full place-items-center overflow-auto p-4"><img alt={artifact.title} src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(artifact.content)}`} className="max-h-full max-w-full" /></div>
        ) : (
          // sandbox không có allow-same-origin: script trong artifact không đọc được cookie hay dữ liệu của app.
          <iframe title={artifact.title} srcDoc={artifact.content} sandbox="allow-scripts" referrerPolicy="no-referrer" className="size-full border-0 bg-white" />
        )}
      </div>
    </section>
  )
}

/** Chia đôi: chat bên trái, artifact bên phải, kéo được vạch giữa. Màn hẹp thì artifact phủ lên. */
export function ArtifactSplit({ children, panel, maximized, className }: { children: ReactNode; panel?: ReactNode; maximized?: boolean; className?: string }) {
  const m = useMessages()
  const root = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(50)
  const [dragging, setDragging] = useState(false)
  const set = (percent: number) => setWidth(Math.min(70, Math.max(30, percent)))
  const onPointerMove = (e: PointerEvent) => {
    const box = root.current?.getBoundingClientRect()
    if (dragging && box) set(((box.right - e.clientX) / box.width) * 100)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowLeft" ? 5 : e.key === "ArrowRight" ? -5 : 0
    if (!step) return
    e.preventDefault()
    set(width + step)
  }
  return (
    <div ref={root} className={cn("@container relative flex min-h-0 min-w-0 flex-1", className)}>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
      {panel && (
        <div
          style={{ "--artifact-width": `${width}%` } as CSSProperties}
          className={cn("absolute inset-0 z-20 flex bg-background", !maximized && "@2xl:static @2xl:z-auto @2xl:w-(--artifact-width) @2xl:shrink-0")}
        >
          {!maximized && (
            <div
              role="separator"
              tabIndex={0}
              aria-orientation="vertical"
              aria-label={m.resizeArtifact}
              aria-valuenow={Math.round(width)}
              aria-valuemin={30}
              aria-valuemax={70}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true) }}
              onPointerMove={onPointerMove}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              onKeyDown={onKeyDown}
              className={cn("w-1 shrink-0 cursor-col-resize touch-none border-l outline-none hover:bg-primary/40 focus-visible:bg-primary @max-2xl:hidden", dragging && "bg-primary")}
            />
          )}
          {/* Đang kéo thì chặn iframe nuốt chuột. */}
          <div className={cn("min-w-0 flex-1", dragging && "pointer-events-none")}>{panel}</div>
        </div>
      )}
    </div>
  )
}
