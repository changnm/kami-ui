"use client"

/* Thẻ một bài trình chiếu trong thư viện. Bìa do app vẽ, thường là <SlideFrame>. */
import { useMessages } from "./i18n.tsx"
import type { ReactNode } from "react"
import { CopyIcon, MoreHorizontalIcon, PencilIcon, PresentationIcon, Trash2Icon } from "lucide-react"
import { Badge } from "./badge.tsx"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu.tsx"
import { Spinner } from "./spinner.tsx"

export function DeckCard({
  title, meta, cover, status, busy, onOpen, onRename, onDuplicate, onDelete, className,
}: {
  title: string
  /** Dòng phụ, ví dụ "12 slide · 3 ngày trước". */
  meta?: ReactNode
  cover?: ReactNode
  status?: "ready" | "draft" | "generating"
  busy?: boolean
  onOpen: () => void
  onRename?: () => void
  onDuplicate?: () => void
  onDelete?: () => void
  className?: string
}) {
  const m = useMessages()
  return (
    <article data-slot="deck-card" aria-busy={busy} className={cn("group/deck relative overflow-hidden rounded-2xl border bg-card transition-colors hover:border-foreground/25", className)}>
      <div aria-hidden inert className="flex aspect-video items-center justify-center overflow-hidden bg-muted text-muted-foreground">
        {cover ?? <PresentationIcon className="size-8" />}
      </div>
      {status && (
        <Badge variant="secondary" className="absolute top-2 left-2 ">
          {status === "generating" && <Spinner />}
          {m.deckStatus[status]}
        </Badge>
      )}
      <div className="flex items-center gap-2 border-t p-3">
        {/* Lớp ::after phủ cả thẻ: bấm đâu cũng mở, nút menu vẫn nằm trên. */}
        <button type="button" onClick={onOpen} className="min-w-0 flex-1 text-left outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50">
          <span className="block truncate font-semibold">{title}</span>
          {meta && <span className="block truncate text-xs text-muted-foreground">{meta}</span>}
        </button>
        {(onRename || onDuplicate || onDelete) && (
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" className="relative" disabled={busy} aria-label={m.optionsFor(title)} />}>{busy ? <Spinner /> : <MoreHorizontalIcon />}</DropdownMenuTrigger>
            <DropdownMenuContent className="w-40" align="end">
              {onRename && <DropdownMenuItem onClick={onRename}><PencilIcon />{m.rename}</DropdownMenuItem>}
              {onDuplicate && <DropdownMenuItem onClick={onDuplicate}><CopyIcon />{m.duplicate}</DropdownMenuItem>}
              {onDelete && <DropdownMenuItem variant="destructive" onClick={onDelete}><Trash2Icon />{m.delete}</DropdownMenuItem>}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </article>
  )
}
