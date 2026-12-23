"use client"

/*
 * Trình chiếu. Phím mũi tên, cách, PageUp/PageDown (bút trình chiếu), Home, End để chuyển slide;
 * F bật tắt toàn màn hình, N ẩn hiện ghi chú, Esc thoát. Bấm một phần ba bên trái slide để lùi, chỗ khác để tiến.
 */
import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { ChevronLeftIcon, ChevronRightIcon, MaximizeIcon, MinimizeIcon, StickyNoteIcon, XIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { SLIDE_SIZE, useElementSize } from "./slide.tsx"
import { Spinner } from "./spinner.tsx"

export function SlidePresenter({
  open, onOpenChange, count, index, onIndexChange, renderSlide, notes, loading, ratio = SLIDE_SIZE.width / SLIDE_SIZE.height,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  count: number
  index: number
  onIndexChange: (index: number) => void
  renderSlide: (index: number) => ReactNode
  /** Ghi chú của slide đang chiếu. Truyền prop này (kể cả chuỗi rỗng) thì chỗ cho ghi chú được giữ cố định. */
  notes?: ReactNode
  ratio?: number
  /** Slide đang được vẽ (canvas, ảnh lớn). */
  loading?: boolean
}) {
  const m = useMessages()
  const popup = useRef<HTMLDivElement>(null)
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Popup ref={popup} className="fixed inset-0 z-50 flex flex-col gap-3 bg-background p-4 outline-none md:p-6">
          <Dialog.Title className="sr-only">{m.present}</Dialog.Title>
          <Stage count={count} index={index} onIndexChange={onIndexChange} renderSlide={renderSlide} notes={notes} loading={loading} ratio={ratio} popup={popup} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Stage({ count, index, onIndexChange, renderSlide, notes, loading, ratio, popup }: { count: number; index: number; onIndexChange: (i: number) => void; renderSlide: (i: number) => ReactNode; notes?: ReactNode; loading?: boolean; ratio: number; popup: { current: HTMLDivElement | null } }) {
  const m = useMessages()
  const [ref, size] = useElementSize<HTMLDivElement>()
  const [showNotes, setShowNotes] = useState(true)
  const [fullscreen, setFullscreen] = useState(false)
  const go = (next: number) => onIndexChange(Math.min(count - 1, Math.max(0, next)))
  // iPhone không cho phần tử thường vào toàn màn hình: ẩn nút đi.
  const canFullscreen = document.fullscreenEnabled
  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void popup.current?.requestFullscreen().catch(() => {})
  }
  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === popup.current)
    document.addEventListener("fullscreenchange", sync)
    return () => document.removeEventListener("fullscreenchange", sync)
  }, [popup])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      // Đang đứng trên một nút thì phím cách dành cho nút đó.
      if (e.key === " " && (e.target as HTMLElement).closest("button, a")) return
      const key = e.key.toLowerCase()
      if (key === "f" && canFullscreen) return toggleFullscreen()
      if (key === "n") return setShowNotes((v) => !v)
      const next = { ArrowRight: index + 1, ArrowDown: index + 1, PageDown: index + 1, " ": index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, PageUp: index - 1, Home: 0, End: count - 1 }[e.key]
      if (next === undefined) return
      e.preventDefault()
      go(next)
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  })
  const onSlideClick = (e: MouseEvent<HTMLDivElement>) => {
    // Liên kết và nút nằm trên slide vẫn bấm được bình thường.
    if ((e.target as HTMLElement).closest("a, button, video, audio")) return
    const box = e.currentTarget.getBoundingClientRect()
    go(e.clientX - box.left < box.width / 3 ? index - 1 : index + 1)
  }

  return (
    <>
      {/* Cạnh nào hết chỗ trước thì quyết định cỡ slide, nên cửa sổ thấp không bị cắt đáy. */}
      <div ref={ref} className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <div style={{ width: Math.min(size.width, size.height * ratio) }} onClick={onSlideClick}>{renderSlide(index)}</div>
        {loading && <span className="absolute inset-0 flex items-center justify-center bg-background/45"><Spinner className="size-8" /></span>}
      </div>
      {/* Toàn màn hình: thanh điều khiển ẩn đi, rê chuột xuống đáy hoặc Tab tới thì hiện. */}
      <div className={cn("flex shrink-0 items-center justify-center gap-3", fullscreen && "absolute inset-x-0 bottom-0 bg-background/80 p-3 opacity-0 transition-opacity focus-within:opacity-100 hover:opacity-100")}>
        <Button variant="outline" size="icon" aria-label={m.previousSlide} disabled={index === 0} onClick={() => go(index - 1)}><ChevronLeftIcon /></Button>
        <span aria-live="polite" className="min-w-14 text-center text-sm text-muted-foreground tabular-nums">{index + 1} / {count}</span>
        <Button variant="outline" size="icon" aria-label={m.nextSlide} disabled={index >= count - 1} onClick={() => go(index + 1)}><ChevronRightIcon /></Button>
        {notes !== undefined && <Button variant="ghost" size="icon" aria-label={m.notesKey} aria-pressed={showNotes} onClick={() => setShowNotes(!showNotes)}><StickyNoteIcon /></Button>}
        {canFullscreen && <Button variant="ghost" size="icon" aria-label={fullscreen ? m.exitFullscreenKey : m.fullscreenKey} onClick={toggleFullscreen}>{fullscreen ? <MinimizeIcon /> : <MaximizeIcon />}</Button>}
        <Dialog.Close render={<Button variant="ghost" size="icon" aria-label={m.exitPresentation} />}><XIcon /></Dialog.Close>
      </div>
      {notes !== undefined && showNotes && !fullscreen && (
        <div className="mx-auto h-32 w-full max-w-3xl shrink-0 overflow-y-auto rounded-xl border bg-muted/30 px-4 py-3">
          <p className="mb-1 text-xs font-semibold text-muted-foreground">{m.notes}</p>
          <div className="text-base leading-7">{notes || <span className="text-muted-foreground">{m.noNotes}</span>}</div>
        </div>
      )}
    </>
  )
}
