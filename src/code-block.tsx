"use client"

import { useMessages } from "./i18n.tsx"
import { useMemo, useRef, useState, type CSSProperties } from "react"
import { highlight } from "sugar-high"
import { CheckIcon, CopyIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"

/** Nút chép vào clipboard, đổi thành dấu tích 1,5 giây khi chép được. */
export function CopyButton({ text, label, className }: { text: string; label?: string; className?: string }) {
  const m = useMessages()
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => { setCopied(true); setTimeout(() => setCopied(false), 1500) },
      () => setCopied(false),
    )
  return (
    <Button variant="ghost" size="icon-sm" aria-label={copied ? m.copied : label ?? m.copy} onClick={copy} className={className}>
      {copied ? <CheckIcon /> : <CopyIcon />}
    </Button>
  )
}

/** Code có tô màu cú pháp. sugar-high tự escape nội dung trước khi trả về HTML. */
export function Highlighted({ code, lineNumbers, className, style }: { code: string; lineNumbers?: boolean; className?: string; style?: CSSProperties }) {
  const html = useMemo(() => highlight(code), [code])
  return (
    <pre tabIndex={0} style={style} className={cn("kami-code focus-ring overflow-auto p-4 font-mono text-[0.8125rem] leading-6", lineNumbers && "kami-code-numbered", className)}>
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  )
}

/** Khối code có thanh tiêu đề. Code dài thì thu gọn, bấm "Xem thêm" để mở hết. */
export function CodeBlock({ code, language, filename, lineNumbers, collapsedLines = 18, className }: {
  code: string
  language?: string
  filename?: string
  lineNumbers?: boolean
  /** Số dòng tối đa trước khi thu gọn; 0 để luôn hiện hết. */
  collapsedLines?: number
  className?: string
}) {
  const m = useMessages()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const toggle = () => {
    setOpen(!open)
    // Thu gọn từ cuối một đoạn dài thì kéo khối code về lại trong tầm mắt.
    if (open) requestAnimationFrame(() => root.current?.scrollIntoView({ block: "nearest" }))
  }
  const lines = code.split("\n").length
  // Chỉ thu gọn khi giấu được từ 4 dòng trở lên, kẻo nút chiếm chỗ hơn phần giấu.
  const long = collapsedLines > 0 && lines > collapsedLines + 3
  return (
    <div ref={root} data-slot="code-block" className={cn("w-full min-w-0 scroll-mt-20 overflow-clip rounded-2xl border bg-card text-left text-card-foreground", className)}>
      <div className="flex items-center gap-2 border-b bg-muted/60 py-1 pr-1.5 pl-4 text-xs">
        <span className="min-w-0 flex-1 truncate font-medium">{filename ?? language ?? "code"}</span>
        {filename && language && <span className="text-muted-foreground uppercase">{language}</span>}
        <CopyButton text={code} label={m.copyCode} />
      </div>
      <div className="relative">
        <Highlighted code={code} lineNumbers={lineNumbers} style={long && !open ? { maxHeight: `${collapsedLines * 1.5 + 1}rem` } : undefined} className={cn(long && !open && "overflow-y-hidden")} />
        {long && !open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-card to-transparent" />}
      </div>
      {long && (
        <button type="button" aria-expanded={open} onClick={toggle} className="focus-ring sticky bottom-0 w-full border-t bg-card py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
          {open ? m.collapse : m.showMore(lines)}
        </button>
      )}
    </div>
  )
}
