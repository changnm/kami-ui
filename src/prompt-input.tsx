"use client"

import { useMessages } from "./i18n.tsx"
import { useRef, useState, type ReactNode } from "react"
import { ArrowUpIcon, PaperclipIcon, SquareIcon, XIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { Spinner } from "./spinner.tsx"

export type PromptFile = { id: string; name: string; uploading?: boolean }

/**
 * Ô soạn tin: Enter gửi, Shift+Enter xuống dòng, không gửi khi bộ gõ đang ghép chữ.
 * Truyền `onFiles` để bật đính kèm (bấm nút, kéo thả, dán). `busy` đổi nút gửi thành nút dừng.
 */
export function PromptInput({
  value, onValueChange, onSubmit, busy, onStop, files = [], onFiles, onRemoveFile, accept, tools, placeholder, className,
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
  className?: string
}) {
  const m = useMessages()
  const picker = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const canSend = !busy && (value.trim().length > 0 || files.length > 0) && !files.some((f) => f.uploading)

  return (
    <form
      data-slot="prompt-input"
      onSubmit={(e) => { e.preventDefault(); if (canSend) onSubmit() }}
      onDragOver={(e) => { if (onFiles && e.dataTransfer.types.includes("Files")) { e.preventDefault(); setDragging(true) } }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false) }}
      onDrop={(e) => { if (!onFiles) return; e.preventDefault(); setDragging(false); onFiles([...e.dataTransfer.files]) }}
      className={cn("relative flex w-full flex-col gap-2 rounded-3xl border border-input bg-popover p-2 shadow-sm transition-shadow focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30", dragging && "border-dashed border-ring bg-primary-soft", className)}
    >
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2 px-1 pt-1">
          {files.map((file) => (
            <li key={file.id} className="flex h-8 max-w-56 items-center gap-1.5 rounded-full bg-muted pr-1 pl-3 text-xs">
              {file.uploading && <Spinner className="size-3" />}
              <span className="truncate">{file.name}</span>
              {onRemoveFile && <Button variant="ghost" size="icon-xs" aria-label={m.remove(file.name)} onClick={() => onRemoveFile(file.id)}><XIcon /></Button>}
            </li>
          ))}
        </ul>
      )}
      <textarea
        aria-label={placeholder}
        placeholder={dragging ? m.dropHere : placeholder ?? m.messagePlaceholder}
        value={value}
        rows={1}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return
          e.preventDefault()
          if (canSend) onSubmit()
        }}
        onPaste={(e) => { if (onFiles && e.clipboardData.files.length) { e.preventDefault(); onFiles([...e.clipboardData.files]) } }}
        className="field-sizing-content max-h-48 min-h-10 w-full resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground pointer-coarse:text-[16px]"
      />
      <div className="flex items-center gap-1">
        {onFiles && (
          <>
            <Button variant="ghost" size="icon" aria-label={m.attach} onClick={() => picker.current?.click()}><PaperclipIcon /></Button>
            <input ref={picker} type="file" multiple accept={accept} className="hidden" onChange={(e) => { onFiles([...(e.target.files ?? [])]); e.target.value = "" }} />
          </>
        )}
        {tools}
        {busy && onStop ? (
          <Button size="icon" aria-label={m.stop} onClick={onStop} className="ml-auto"><SquareIcon className="fill-current" /></Button>
        ) : (
          <Button type="submit" size="icon" aria-label={m.send} disabled={!canSend} className="ml-auto"><ArrowUpIcon /></Button>
        )}
      </div>
    </form>
  )
}
