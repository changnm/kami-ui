"use client"

/* Khung slide và dải slide. Thư viện không vẽ nội dung slide: app đưa vào (DOM, canvas, ảnh). */
import { useMessages } from "./i18n.tsx"
import { useEffect, useState, type ComponentProps, type CSSProperties, type DragEvent, type ReactNode } from "react"
import { ArrowDownIcon, ArrowUpIcon, CopyIcon, MoreHorizontalIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu.tsx"
import { Spinner } from "./spinner.tsx"

export const SLIDE_SIZE = { width: 1280, height: 720 }

/** Đo một phần tử; dùng để co slide theo chỗ còn trống. */
export function useElementSize<T extends HTMLElement>() {
  // Ref dạng callback: phần tử gắn vào muộn (đổi bước, mở hộp thoại) vẫn được đo.
  const [node, ref] = useState<T | null>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  useEffect(() => {
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry!.contentRect.width, height: entry!.contentRect.height }))
    observer.observe(node)
    return () => observer.disconnect()
  }, [node])
  return [ref, size] as const
}

/**
 * Nội dung được dựng ở đúng kích thước thiết kế (mặc định 1280×720) rồi thu phóng theo khung,
 * nên chữ và khoảng cách giống hệt nhau ở ảnh thu nhỏ, khung sửa và lúc trình chiếu.
 */
export function SlideFrame({ children, width = SLIDE_SIZE.width, height = SLIDE_SIZE.height, className, style, ...props }: ComponentProps<"div"> & { width?: number; height?: number }) {
  const [ref, size] = useElementSize<HTMLDivElement>()
  return (
    <div ref={ref} data-slot="slide-frame" className={cn("relative w-full overflow-hidden bg-white text-neutral-900", className)} style={{ aspectRatio: `${width} / ${height}`, ...style }} {...props}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width, height, transform: `scale(${size.width / width})`, visibility: size.width ? undefined : "hidden" } as CSSProperties}>
        {children}
      </div>
    </div>
  )
}

/** Kéo thả để đổi thứ tự bằng API có sẵn của trình duyệt. Màn cảm ứng và bàn phím dùng menu "Chuyển lên/xuống". */
export function useDragReorder(onReorder?: (from: number, to: number) => void) {
  const [drag, setDrag] = useState<{ from: number; over: number }>()
  return (index: number) => ({
    draggable: Boolean(onReorder),
    "data-dragging": drag?.from === index || undefined,
    "data-over": (drag && drag.over === index && drag.from !== index) || undefined,
    onDragStart: (e: DragEvent) => { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(index)); setDrag({ from: index, over: index }) },
    onDragOver: (e: DragEvent) => { if (!drag) return; e.preventDefault(); if (drag.over !== index) setDrag({ ...drag, over: index }) },
    onDrop: (e: DragEvent) => { if (!drag) return; e.preventDefault(); if (drag.from !== index) onReorder?.(drag.from, index); setDrag(undefined) },
    onDragEnd: () => setDrag(undefined),
  })
}

/** Trả về mảng mới với phần tử `from` chuyển tới `to`. */
export function moveItem<T>(items: readonly T[], from: number, to: number) {
  const next = [...items]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

export function SlideRail<T extends { id: string }>({
  slides, activeId, renderSlide, onSelect, onReorder, onDuplicate, onDelete, onAdd, busyId, pending = 0, orientation = "vertical", className,
}: {
  slides: readonly T[]
  activeId?: string
  renderSlide: (slide: T, index: number) => ReactNode
  onSelect: (id: string) => void
  onReorder?: (from: number, to: number) => void
  onDuplicate?: (id: string) => void
  onDelete?: (id: string) => void
  onAdd?: () => void
  /** Slide đang được tạo lại. */
  busyId?: string
  /** Số slide còn đang sinh, giữ chỗ để dải không nhảy. */
  pending?: number
  /** "horizontal" cho màn hẹp, đặt dưới khung sửa. */
  orientation?: "vertical" | "horizontal"
  className?: string
}) {
  const m = useMessages()
  const row = orientation === "horizontal"
  const dragProps = useDragReorder(onReorder)
  const hasMenu = onReorder || onDuplicate || onDelete
  return (
    <nav aria-label={m.slideList} className={cn("flex shrink-0 gap-2 p-2", row ? "w-full items-start overflow-x-auto" : "w-52 flex-col overflow-y-auto", className)}>
      <ol className={cn("flex gap-2", !row && "flex-col")}>
        {slides.map((slide, index) => (
          <li key={slide.id} {...dragProps(index)} className={cn("group/slide relative flex gap-2 rounded-lg data-dragging:opacity-50 data-over:bg-brand-soft", row && "w-44 shrink-0")}>
            <span className="w-4 shrink-0 pt-1 text-right text-xs text-muted-foreground tabular-nums">{index + 1}</span>
            <button
              type="button"
              aria-label={`Slide ${index + 1}`}
              aria-current={slide.id === activeId || undefined}
              onClick={() => onSelect(slide.id)}
              onKeyDown={(e) => {
                // Alt + mũi tên: đổi thứ tự không cần chuột.
                const to = e.key === (row ? "ArrowLeft" : "ArrowUp") ? index - 1 : e.key === (row ? "ArrowRight" : "ArrowDown") ? index + 1 : -1
                if (!e.altKey || to < 0 || to >= slides.length) return
                e.preventDefault()
                onReorder?.(index, to)
              }}
              className="focus-ring block min-w-0 flex-1 overflow-hidden rounded-md border-2 border-transparent ring-1 ring-border aria-current:border-primary aria-current:ring-0"
            >
              <span aria-hidden inert className="pointer-events-none block">{renderSlide(slide, index)}</span>
              {slide.id === busyId && <span className="absolute inset-0 flex items-center justify-center bg-background/70"><Spinner /></span>}
            </button>
            {hasMenu && (
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="secondary" size="icon-xs" aria-label={m.slideOptions(index + 1)} className="absolute top-1 right-1 opacity-0 group-hover/slide:opacity-100 focus-visible:opacity-100 data-popup-open:opacity-100 pointer-coarse:opacity-100" />}><MoreHorizontalIcon /></DropdownMenuTrigger>
                <DropdownMenuContent className="w-44" align="start">
                  {onReorder && <DropdownMenuItem disabled={index === 0} onClick={() => onReorder(index, index - 1)}><ArrowUpIcon className={cn(row && "-rotate-90")} />{row ? m.moveLeft : m.moveUp}</DropdownMenuItem>}
                  {onReorder && <DropdownMenuItem disabled={index === slides.length - 1} onClick={() => onReorder(index, index + 1)}><ArrowDownIcon className={cn(row && "-rotate-90")} />{row ? m.moveRight : m.moveDown}</DropdownMenuItem>}
                  {onDuplicate && <DropdownMenuItem onClick={() => onDuplicate(slide.id)}><CopyIcon />{m.duplicate}</DropdownMenuItem>}
                  {onDelete && <DropdownMenuItem variant="destructive" disabled={slides.length === 1} onClick={() => onDelete(slide.id)}><Trash2Icon />{m.delete}</DropdownMenuItem>}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </li>
        ))}
        {Array.from({ length: pending }, (_, i) => (
          <li key={`pending-${i}`} className={cn("flex gap-2", row && "w-44 shrink-0")}>
            <span className="w-4 shrink-0 pt-1 text-right text-xs text-muted-foreground tabular-nums">{slides.length + i + 1}</span>
            <span role="status" aria-label={m.creatingSlide} className="flex aspect-video flex-1 items-center justify-center rounded-md bg-muted motion-safe:animate-pulse"><Spinner /></span>
          </li>
        ))}
      </ol>
      {onAdd && <Button variant="outline" size="sm" className={row ? "shrink-0" : "ml-6"} onClick={onAdd}><PlusIcon />{m.addSlide}</Button>}
    </nav>
  )
}
