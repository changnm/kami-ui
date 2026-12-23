"use client"

/* Sửa dàn ý trước khi sinh slide: mỗi slide một thẻ, kéo đổi thứ tự, bấm vào để sửa. */
import { useMessages } from "./i18n.tsx"
import { useState, type ReactNode } from "react"
import { ArrowDownIcon, ArrowUpIcon, CopyIcon, GripVerticalIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { moveItem, useDragReorder } from "./slide.tsx"
import { Skeleton } from "./skeleton.tsx"
import { Textarea } from "./textarea.tsx"

export type OutlineItem = { id: string; content: string }

export function OutlineEditor({
  items, onChange, renderContent, disabled, loading = 0, className,
}: {
  items: readonly OutlineItem[]
  onChange: (items: OutlineItem[]) => void
  /** Cách hiện nội dung khi không sửa, ví dụ `(c) => <Markdown>{c}</Markdown>`. */
  renderContent?: (content: string) => ReactNode
  disabled?: boolean
  /** Số thẻ còn đang sinh. */
  loading?: number
  className?: string
}) {
  const m = useMessages()
  const [editing, setEditing] = useState<string>()
  // Chỉ kéo bằng tay cầm, nếu không thì không bôi đen chữ trong ô sửa được.
  const [armed, setArmed] = useState(false)
  const dragProps = useDragReorder(disabled ? undefined : (from, to) => onChange(moveItem(items, from, to)))

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <ol className="flex flex-col gap-3">
        {items.map((item, index) => (
          <li key={item.id} {...dragProps(index)} draggable={armed && !disabled} className="rounded-2xl border bg-card p-3 data-dragging:opacity-50 data-over:border-primary">
            <div className="mb-2 flex items-center gap-1">
              <span aria-hidden onPointerDown={() => setArmed(true)} onPointerUp={() => setArmed(false)} className="cursor-grab p-1 text-muted-foreground active:cursor-grabbing pointer-coarse:hidden"><GripVerticalIcon className="size-4" /></span>
              <span className="mr-auto text-sm font-semibold">Slide {index + 1}</span>
              <Button variant="ghost" size="icon-sm" aria-label={m.moveSlideUp(index + 1)} disabled={disabled || index === 0} onClick={() => onChange(moveItem(items, index, index - 1))}><ArrowUpIcon /></Button>
              <Button variant="ghost" size="icon-sm" aria-label={m.moveSlideDown(index + 1)} disabled={disabled || index === items.length - 1} onClick={() => onChange(moveItem(items, index, index + 1))}><ArrowDownIcon /></Button>
              <Button variant="ghost" size="icon-sm" aria-label={m.duplicateSlide(index + 1)} disabled={disabled} onClick={() => onChange([...items.slice(0, index + 1), { ...item, id: crypto.randomUUID() }, ...items.slice(index + 1)])}><CopyIcon /></Button>
              <Button variant="ghost" size="icon-sm" aria-label={m.deleteSlide(index + 1)} disabled={disabled} onClick={() => onChange(items.filter((i) => i.id !== item.id))}><Trash2Icon /></Button>
            </div>
            {editing === item.id && !disabled ? (
              <Textarea
                autoFocus
                aria-label={m.slideContent(index + 1)}
                value={item.content}
                onChange={(e) => onChange(items.map((i) => (i.id === item.id ? { ...i, content: e.target.value } : i)))}
                onBlur={() => setEditing(undefined)}
                onKeyDown={(e) => e.key === "Escape" && setEditing(undefined)}
                className="min-h-28"
              />
            ) : (
              <button type="button" disabled={disabled} aria-label={m.editSlide(index + 1)} onClick={() => setEditing(item.id)} className="focus-ring block w-full rounded-xl px-2 py-1 text-left text-sm whitespace-pre-wrap hover:bg-muted/50 disabled:hover:bg-transparent">
                {item.content.trim() ? (renderContent?.(item.content) ?? item.content) : <span className="text-muted-foreground">{m.emptySlide}</span>}
              </button>
            )}
          </li>
        ))}
      </ol>
      {Array.from({ length: loading }, (_, i) => <Skeleton key={i} className="h-28 w-full rounded-2xl" />)}
      <Button variant="outline" disabled={disabled} onClick={() => { const id = crypto.randomUUID(); onChange([...items, { id, content: "" }]); setEditing(id) }}><PlusIcon />{m.addSlide}</Button>
    </div>
  )
}
