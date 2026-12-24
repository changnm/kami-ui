"use client"

import { useMessages } from "./i18n.tsx"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { ArrowUpIcon, Maximize2Icon, PaperclipIcon, SquareIcon } from "lucide-react"
import { AttachmentCard, type Attachment } from "./attachment.tsx"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { Dialog, DialogContent, DialogTitle } from "./dialog.tsx"
import { Sheet, SheetContent, SheetTitle } from "./sheet.tsx"

// Cao hơn ngưỡng này (px) là đã xuống dòng; cao hơn ngưỡng sau thì có nút mở rộng.
const ONE_LINE = 40
const LONG = 70
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

export type PromptFile = Attachment & { id: string }

/**
 * Ô soạn tin: Enter gửi, Shift+Enter xuống dòng, không gửi khi bộ gõ đang ghép chữ.
 * Truyền `onFiles` để bật đính kèm (bấm nút, kéo thả, dán). `busy` đổi nút gửi thành nút dừng.
 * Ô tự cao theo chữ rồi cuộn bên trong; tin dài có nút mở trình soạn lớn trong dialog hoặc sheet.
 */
export function PromptInput({
  value, onValueChange, onSubmit, busy, onStop, files = [], onFiles, onRemoveFile, accept, tools, placeholder, maxLength, autoFocus, expand = "dialog", className,
}: {
  value: string
  onValueChange: (value: string) => void
  onSubmit: () => void
  busy?: boolean
  onStop?: () => void
  files?: readonly PromptFile[]
  onFiles?: (files: File[]) => void
  onRemoveFile?: (id: string) => void
  accept?: string
  tools?: ReactNode
  placeholder?: string
  /** Giới hạn ký tự; bộ đếm hiện khi đã dùng 80%. */
  maxLength?: number
  autoFocus?: boolean
  /** Where a long message opens for editing; `false` hides the button. */
  expand?: "dialog" | "sheet" | false
  className?: string
}) {
  const m = useMessages()
  const picker = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const [expanded, setExpanded] = useState(false)
  // Đã xuống dòng thì giữ bố cục hai hàng tới khi xoá hết, để không nhảy qua lại khi bề ngang đổi.
  const [multiline, setMultiline] = useState(false)
  const [long, setLong] = useState(false)
  const [overflowing, setOverflowing] = useState(false)
  const stacked = Boolean(tools) || multiline

  // Tự đo chiều cao thay cho field-sizing, thứ Firefox chưa có.
  useBrowserLayoutEffect(() => {
    const el = input.current
    if (!el) return
    const measure = () => {
      el.style.height = "0px"
      const height = el.scrollHeight
      el.style.height = `${height}px`
      setMultiline((was) => value !== "" && (was || height > ONE_LINE))
      setLong(value !== "" && height > LONG)
      setOverflowing(height > el.clientHeight + 1)
    }
    measure()
    let width = el.clientWidth
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return
      width = el.clientWidth
      measure()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, stacked])

  const canSend = !busy && (value.trim().length > 0 || files.length > 0) && !files.some((f) => f.uploading)

  const submit = () => {
    if (!canSend) return
    setExpanded(false)
    onSubmit()
  }
  const text = {
    "aria-label": placeholder ?? m.messagePlaceholder,
    placeholder: dragging ? m.dropHere : placeholder ?? m.messagePlaceholder,
    value,
    maxLength,
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => onValueChange(e.target.value),
    onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
      e.preventDefault()
      submit()
    },
    onPaste: (e: React.ClipboardEvent<HTMLTextAreaElement>) => { if (onFiles && e.clipboardData.files.length) { e.preventDefault(); onFiles([...e.clipboardData.files]) } },
  }
  const drop = {
    onDragOver: (e: React.DragEvent) => { if (onFiles && e.dataTransfer.types.includes("Files")) { e.preventDefault(); setDragging(true) } },
    onDragLeave: (e: React.DragEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false) },
    onDrop: (e: React.DragEvent) => { if (!onFiles) return; e.preventDefault(); setDragging(false); onFiles([...e.dataTransfer.files]) },
  }
  const fileList = files.length > 0 && (
    <ul className="flex max-h-36 flex-wrap gap-2 overflow-y-auto p-1.5">
      {files.map((file) => (
        <li key={file.id}>
          <AttachmentCard attachment={file} onRemove={onRemoveFile && (() => onRemoveFile(file.id))} />
        </li>
      ))}
    </ul>
  )
  const attach = onFiles && (
    <Button variant="ghost" size="icon" className="text-muted-foreground" aria-label={m.attach} onClick={() => picker.current?.click()}><PaperclipIcon /></Button>
  )
  const actions = (
    <div className="ml-auto flex items-center gap-2">
      {maxLength !== undefined && value.length >= maxLength * 0.8 && (
        <span className={cn("text-xs tabular-nums text-muted-foreground", value.length >= maxLength && "text-destructive")}>{value.length}/{maxLength}</span>
      )}
      {busy && onStop ? (
        <Button size="icon" aria-label={m.stop} onClick={onStop}><SquareIcon className="fill-current" /></Button>
      ) : (
        <Button size="icon" aria-label={m.send} disabled={!canSend} onClick={submit} className="disabled:bg-muted disabled:bg-none disabled:text-muted-foreground disabled:opacity-100"><ArrowUpIcon /></Button>
      )}
    </div>
  )
  // Trình soạn lớn: cùng nội dung, file và công cụ với ô nhỏ.
  const editor = (
    <div {...drop} data-slot="prompt-editor" className={cn("flex min-h-0 flex-1 flex-col gap-2 rounded-3xl border border-input p-2 focus-within:border-foreground/30", dragging && "border-dashed border-ring bg-primary-soft")}>
      {fileList}
      <textarea {...text} autoFocus onFocus={(e) => e.target.setSelectionRange(value.length, value.length)} className="min-h-0 w-full flex-1 resize-none bg-transparent px-3 py-2 text-sm leading-6 outline-none [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] placeholder:text-muted-foreground pointer-coarse:text-[16px]" />
      <div className="flex flex-wrap items-center gap-1">
        {attach}
        {tools}
        {actions}
      </div>
    </div>
  )

  return (
    <>
      <form
        {...drop}
        data-slot="prompt-input"
        onSubmit={(e) => { e.preventDefault(); submit() }}
        // Bấm vào chỗ trống trong khung cũng là bấm vào ô nhập.
        onMouseDown={(e) => { const t = e.target as HTMLElement; if (e.currentTarget.contains(t) && !t.closest("button, a, input, textarea, [role=button], [role=combobox]")) { e.preventDefault(); input.current?.focus() } }}
        className={cn("relative flex w-full cursor-text flex-col gap-2 rounded-[1.75rem] border border-input bg-popover p-2 transition-colors focus-within:border-foreground/30", dragging && "border-dashed border-ring bg-primary-soft", className)}
      >
        {fileList}
        {expand && long && (
          <Button variant="ghost" size="icon-sm" className="absolute top-2 right-2 z-10 text-muted-foreground" aria-label={m.expand} aria-haspopup="dialog" onClick={() => setExpanded(true)}>
            <Maximize2Icon />
          </Button>
        )}
        {onFiles && <input ref={picker} type="file" multiple accept={accept} className="hidden" onChange={(e) => { onFiles([...(e.target.files ?? [])]); e.target.value = "" }} />}
        {/* Một hàng; nhiều dòng hoặc có `tools` thì ô nhập chiếm riêng hàng trên. */}
        <div className={cn("flex items-end gap-1", stacked && "flex-wrap")}>
          {attach}
          <textarea
            {...text}
            ref={input}
            rows={1}
            autoFocus={autoFocus}
            className={cn(
              "max-h-50 min-h-9 min-w-0 flex-1 resize-none overflow-y-auto bg-transparent px-1 py-2 text-sm leading-5 outline-none [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] placeholder:text-muted-foreground pointer-coarse:text-[16px]",
              !onFiles && "px-3",
              stacked && "order-first basis-full px-3",
              multiline && "pr-10",
              overflowing && "scroll-fade-y scroll-fade-6",
            )}
          />
          {tools}
          {actions}
        </div>
      </form>
      {expand === "dialog" && (
        <Dialog open={expanded} onOpenChange={setExpanded}>
          <DialogContent className="flex h-[min(40rem,calc(100dvh-2rem))] flex-col gap-3 p-4 sm:max-w-3xl">
            <DialogTitle className="pl-1">{m.editMessage}</DialogTitle>
            {editor}
          </DialogContent>
        </Dialog>
      )}
      {expand === "sheet" && (
        <Sheet open={expanded} onOpenChange={setExpanded}>
          <SheetContent className="gap-3 p-4 data-[side=right]:w-full data-[side=right]:sm:max-w-xl">
            <SheetTitle className="pl-1">{m.editMessage}</SheetTitle>
            {editor}
          </SheetContent>
        </Sheet>
      )}
    </>
  )
}
