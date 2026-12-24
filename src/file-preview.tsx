"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { DownloadIcon, Maximize2Icon, Minimize2Icon, PrinterIcon, RotateCwIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { Highlighted } from "./code-block.tsx"
import { Dialog, DialogContent, DialogTitle } from "./dialog.tsx"
import { cn } from "./cn.ts"
import { FileTypeIcon } from "./file-type-icon.tsx"
import { useMessages } from "./i18n.tsx"
import { downloadFile, ImagePreview } from "./image-preview.tsx"
import { Spinner } from "./spinner.tsx"

/** A file to show: one picked on this device (`file`) or a stored one (`url`). */
export type PreviewSource = { name: string; file?: Blob; url?: string }

export type FileKind = "image" | "pdf" | "video" | "audio" | "csv" | "code" | "text" | "office" | "other"

const KINDS: [FileKind, RegExp][] = [
  ["image", /^(png|jpe?g|gif|webp|avif|svg|bmp|ico)$/],
  ["pdf", /^pdf$/],
  ["office", /^(docx?|xlsx?|pptx?)$/],
  ["video", /^(mp4|webm|mov|m4v|ogv)$/],
  ["audio", /^(mp3|wav|ogg|m4a|aac|flac)$/],
  ["csv", /^(csv|tsv)$/],
  ["code", /^(js|jsx|ts|tsx|json|css|scss|html?|xml|py|rb|go|rs|java|kt|swift|c|h|cpp|cs|php|sh|sql|ya?ml|toml)$/],
  ["text", /^(txt|md|log|srt|vtt)$/],
]

export const fileExtension = (name: string) => /\.([a-z0-9]+)$/i.exec(name.split(/[?#]/)[0]!)?.[1]!.toLowerCase() ?? ""

/** Loại file, đoán theo đuôi tên; tên không có đuôi thì xem MIME hoặc đuôi trong link. */
export function fileKind({ name, file, url }: PreviewSource): FileKind {
  const ext = fileExtension(name) || fileExtension(url ?? "")
  const found = KINDS.find(([, pattern]) => pattern.test(ext))?.[0]
  if (found) return found
  const mime = /^(image|video|audio|text)\//.exec(file?.type ?? "")?.[1]
  return (mime as FileKind | undefined) ?? "other"
}

/** Link dùng được cho một file: `url` có sẵn, hoặc object URL của `file`, thu hồi khi đổi file. */
export function useFileUrl(source?: PreviewSource, type?: string) {
  const file = source?.file
  const [local, setLocal] = useState<string>()
  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(type ? new Blob([file], { type }) : file)
    setLocal(url)
    return () => { URL.revokeObjectURL(url); setLocal(undefined) }
  }, [file, type])
  return file ? local : source?.url
}

// Trình xem của Microsoft tự tải file theo link, nên chỉ mở được link công khai, không mở được file còn ở máy.
const officeViewer = (url?: string) => {
  if (!url || /^(blob|data):/.test(url)) return
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(new URL(url, location.href).href)}`
}

/** In riêng nội dung file qua iframe ẩn, không in cả trang. */
const print = (title: string, content: HTMLElement) => {
  const frame = document.createElement("iframe")
  frame.style.cssText = "position:fixed;width:0;height:0;border:0"
  document.body.appendChild(frame)
  const doc = frame.contentDocument!
  doc.title = title
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach((style) => doc.head.appendChild(style.cloneNode(true)))
  doc.body.appendChild(content.cloneNode(true))
  // Chờ stylesheet tải xong rồi mới in.
  setTimeout(() => {
    frame.contentWindow!.addEventListener("afterprint", () => frame.remove())
    frame.contentWindow!.print()
  }, 300)
}

// File chữ lớn hơn mức này chỉ hiện phần đầu, kẻo đứng trang.
const MAX_TEXT = 200_000
const MAX_ROWS = 500

function parseCsv(text: string, separator: string) {
  const rows: string[][] = []
  let row: string[] = [], field = "", quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!
    if (quoted) {
      if (c !== '"') field += c
      else if (text[i + 1] === '"') { field += c; i++ }
      else quoted = false
    } else if (c === '"') quoted = true
    else if (c === separator) { row.push(field); field = "" }
    else if (c === "\n") { rows.push([...row, field]); row = []; field = "" }
    else if (c !== "\r") field += c
  }
  if (field || row.length) rows.push([...row, field])
  return rows
}

function Csv({ text, separator }: { text: string; separator: string }) {
  const [head = [], ...body] = parseCsv(text, separator).slice(0, MAX_ROWS + 1)
  return (
    <table className="w-full border-collapse text-sm">
      <thead className="sticky top-0 bg-muted">
        <tr>{head.map((cell, i) => <th key={i} className="border-b px-3 py-2 text-left font-medium whitespace-nowrap">{cell}</th>)}</tr>
      </thead>
      <tbody>
        {body.map((row, r) => (
          <tr key={r} className="border-b last:border-0">
            {head.map((_, i) => <td key={i} className="px-3 py-2 align-top whitespace-pre-wrap">{row[i]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function TextBody({ source, kind, fallback }: { source: PreviewSource; kind: FileKind; fallback: ReactNode }) {
  const m = useMessages()
  const [text, setText] = useState<string | null>()
  const { file, url } = source
  useEffect(() => {
    let cancelled = false
    setText(undefined)
    const load = file ? file.slice(0, MAX_TEXT).text() : fetch(url!).then((res) => { if (!res.ok) throw new Error(res.statusText); return res.text() })
    load.then(
      (value) => { if (!cancelled) setText(value.slice(0, MAX_TEXT)) },
      () => { if (!cancelled) setText(null) },
    )
    return () => { cancelled = true }
  }, [file, url])
  if (text === null) return fallback
  if (text === undefined) return <div className="grid size-full place-items-center"><Spinner aria-label={m.loading} /></div>
  return (
    <div className="size-full overflow-auto bg-card">
      {kind === "csv" ? <Csv text={text} separator={fileExtension(source.name) === "tsv" ? "\t" : ","} />
        : kind === "code" ? <Highlighted code={text} lineNumbers className="overflow-visible" />
        : <pre tabIndex={0} className="p-5 font-mono text-[0.8125rem] leading-6 break-words whitespace-pre-wrap">{text}</pre>}
    </div>
  )
}

/**
 * Xem file ngay trong app: ảnh, PDF, video, audio, CSV, code và chữ. Word, Excel, PowerPoint xem
 * (không sửa) qua Office Online khi file có `url` công khai: link đó được gửi cho Microsoft.
 * Truyền `renderPreview` nếu app có trình xem riêng. Loại khác hiện nút tải về.
 */
export function FilePreview({ source, open, onOpenChange, renderPreview }: {
  source: PreviewSource
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Your own viewer for some files; return `undefined` to use the built-in one. */
  renderPreview?: (source: PreviewSource) => ReactNode
}) {
  const m = useMessages()
  const kind = fileKind(source)
  // PDF hiện trong iframe cùng nguồn: ép MIME để file HTML đội đuôi .pdf không chạy được.
  const url = useFileUrl(open ? source : undefined, kind === "pdf" ? "application/pdf" : undefined)
  const [full, setFull] = useState(false)
  const [zoom, setZoom] = useState(1)
  // Office Online thỉnh thoảng lỗi mà không báo được, nên cho người dùng tự tải lại.
  const [reloads, setReloads] = useState(0)
  const content = useRef<HTMLDivElement>(null)
  useEffect(() => { setZoom(1); if (!open) setFull(false) }, [open, source.name])
  const isText = (kind === "csv" || kind === "code" || kind === "text") && Boolean(source.file || source.url)
  const office = kind === "office" ? officeViewer(source.url) : undefined

  if (kind === "image" && !renderPreview) {
    return <ImagePreview images={url ? [{ url, name: source.name }] : []} open={open} onOpenChange={onOpenChange} />
  }

  const download = () => {
    if (!source.file) return void downloadFile(source.url!, source.name)
    const local = URL.createObjectURL(source.file)
    void downloadFile(local, source.name)
    setTimeout(() => URL.revokeObjectURL(local), 1000)
  }
  const fallback = (
    <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground">
      <FileTypeIcon name={source.name} className="size-16" />
      <p>{m.noPreview}</p>
      {(source.file || source.url) && <Button variant="outline" size="sm" onClick={download}><DownloadIcon /> {m.download}</Button>}
    </div>
  )
  const body = () => {
    const custom = renderPreview?.(source)
    if (custom !== undefined) return custom
    if (office) return <iframe key={reloads} src={office} title={source.name} className="size-full border-0" />
    if (isText) return <div ref={content} className="size-full" style={{ zoom }}><TextBody source={source} kind={kind} fallback={fallback} /></div>
    if (!url) return fallback
    if (kind === "image") return <img src={url} alt={source.name} className="size-full object-contain" />
    if (kind === "pdf") return <iframe src={url} title={source.name} className="size-full border-0" />
    if (kind === "video") return <video src={url} controls playsInline preload="metadata" className="size-full bg-black" />
    if (kind === "audio") return <div className="grid size-full place-items-center p-6"><audio src={url} controls className="w-full max-w-md" /></div>
    return fallback
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-slot="file-preview" className={cn("flex flex-col gap-0 overflow-hidden p-0", full ? "h-dvh max-w-none rounded-none sm:max-w-none" : "h-[min(46rem,calc(100dvh-2rem))] sm:max-w-5xl")}>
        <div className="flex items-center gap-2 border-b py-2 pr-12 pl-5">
          <FileTypeIcon name={source.name} className="size-7" />
          <DialogTitle className="min-w-0 flex-1 truncate py-2">{source.name}</DialogTitle>
          {isText && (
            <>
              <Button variant="ghost" size="icon-sm" aria-label={m.zoomOut} disabled={zoom <= 0.5} onClick={() => setZoom(zoom - 0.25)}><ZoomOutIcon /></Button>
              <span className="w-10 text-center text-xs tabular-nums text-muted-foreground max-sm:hidden">{zoom * 100}%</span>
              <Button variant="ghost" size="icon-sm" aria-label={m.zoomIn} disabled={zoom >= 2} onClick={() => setZoom(zoom + 0.25)}><ZoomInIcon /></Button>
              <Button variant="ghost" size="icon-sm" aria-label={m.print} onClick={() => { const node = content.current?.firstElementChild?.firstElementChild; if (node) print(source.name, node as HTMLElement) }}><PrinterIcon /></Button>
            </>
          )}
          {office && <Button variant="ghost" size="icon-sm" aria-label={m.reload} onClick={() => setReloads(reloads + 1)}><RotateCwIcon /></Button>}
          {(source.file || source.url) && <Button variant="ghost" size="icon-sm" aria-label={m.download} onClick={download}><DownloadIcon /></Button>}
          <Button variant="ghost" size="icon-sm" className="max-sm:hidden" aria-label={full ? m.shrink : m.expand} onClick={() => setFull(!full)}>{full ? <Minimize2Icon /> : <Maximize2Icon />}</Button>
        </div>
        <div className="min-h-0 flex-1 bg-muted/40">{open && body()}</div>
      </DialogContent>
    </Dialog>
  )
}
