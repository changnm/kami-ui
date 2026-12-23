"use client"

/* Khung chat. Chỉ lo giao diện: dữ liệu, streaming và gọi API ở lại trong app. */
import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react"
import { ArrowDownIcon, ChevronRightIcon, CircleAlertIcon, CircleCheckIcon, LoaderCircleIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { CodeBlock } from "./code-block.tsx"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible.tsx"
import { ShimmerText } from "./motion.tsx"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./sheet.tsx"

/** Vùng tin nhắn: tự bám đáy khi có nội dung mới, trừ khi người dùng đã cuộn lên đọc. */
export function ChatMessages({ children, className, ...props }: ComponentProps<"div">) {
  const m = useMessages()
  const scroller = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const stick = useRef(true)
  const [atBottom, setAtBottom] = useState(true)
  const toBottom = () => { stick.current = true; scroller.current?.scrollTo({ top: scroller.current.scrollHeight }) }

  useEffect(() => {
    const observer = new ResizeObserver(() => { if (stick.current) toBottom() })
    if (content.current) observer.observe(content.current)
    if (scroller.current) observer.observe(scroller.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={cn("relative min-h-0 flex-1", className)} {...props}>
      <div
        ref={scroller}
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget
          const near = el.scrollHeight - el.scrollTop - el.clientHeight < 40
          stick.current = near
          setAtBottom(near)
        }}
        className="focus-ring h-full overflow-y-auto"
      >
        <div ref={content} role="log" className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">{children}</div>
      </div>
      {!atBottom && (
        <Button variant="outline" size="icon" aria-label={m.scrollLatest} onClick={toBottom} className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-popover shadow-md">
          <ArrowDownIcon />
        </Button>
      )}
    </div>
  )
}

/** Một tin nhắn. Người dùng: bong bóng bên phải. Trợ lý: chữ trần bên trái. */
export function ChatMessage({ from, avatar, actions, children, className }: { from: "user" | "assistant"; avatar?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  const user = from === "user"
  return (
    <div data-from={from} className={cn("group/message flex w-full gap-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2", user && "flex-row-reverse", className)}>
      {avatar && <div className="shrink-0">{avatar}</div>}
      <div className={cn("flex min-w-0 flex-col gap-1.5", user ? "max-w-[85%] items-end" : "flex-1 items-start")}>
        <div className={cn("min-w-0 break-words", user ? "rounded-3xl rounded-br-lg bg-muted px-4 py-2.5 whitespace-pre-wrap" : "w-full leading-relaxed")}>{children}</div>
        {actions && <div className="flex gap-0.5 text-muted-foreground opacity-0 transition-opacity group-focus-within/message:opacity-100 group-hover/message:opacity-100 [@media(hover:none)]:opacity-100">{actions}</div>}
      </div>
    </div>
  )
}

/** Ba chấm khi trợ lý chưa trả chữ nào. */
export function ChatTyping({ label }: { label?: string }) {
  const m = useMessages()
  return (
    <div role="status" aria-label={label ?? m.replying} className="flex h-6 items-center gap-1">
      {[0, 1, 2].map((i) => <span key={i} className="kami-dot size-1.5 rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.15}s` }} />)}
    </div>
  )
}

/** Phần suy luận, gập được. `active`: đang nghĩ. */
export function ChatThinking({ active, label, children }: { active?: boolean; label?: string; children?: ReactNode }) {
  const m = useMessages()
  const text = label ?? (active ? m.thinking : m.thought)
  return (
    <Collapsible className="w-full">
      <CollapsibleTrigger className="focus-ring group/thinking flex items-center gap-1 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground">
        {active ? <ShimmerText>{text}</ShimmerText> : text}
        <ChevronRightIcon className="size-3.5 transition-transform group-data-panel-open/thinking:rotate-90" />
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 border-l-2 pl-3 text-muted-foreground">{children}</CollapsibleContent>
    </Collapsible>
  )
}

export type ToolCall = { id: string; name: string; status: "running" | "done" | "failed"; input?: unknown; output?: unknown }

const json = (value: unknown) => (typeof value === "string" ? value : JSON.stringify(value, null, 2))
const ICONS = {
  running: <LoaderCircleIcon className="size-3.5 animate-spin" />,
  done: <CircleCheckIcon className="size-3.5 text-primary" />,
  failed: <CircleAlertIcon className="size-3.5 text-destructive" />,
}

/** "Đã dùng 2 công cụ": mở panel bên phải xem yêu cầu và kết quả của từng công cụ. */
export function ChatTools({ tools }: { tools: readonly ToolCall[] }) {
  const m = useMessages()
  const running = tools.find((t) => t.status === "running")
  const failed = tools.some((t) => t.status === "failed")
  return (
    <Sheet>
      <SheetTrigger className="focus-ring flex w-fit items-center gap-1.5 rounded-full py-1 text-xs font-semibold text-muted-foreground hover:text-foreground">
        {ICONS[running ? "running" : failed ? "failed" : "done"]}
        {running ? <ShimmerText>{m.runningTool(running.name)}</ShimmerText> : m.usedTools(tools.length)}
        <ChevronRightIcon className="size-3.5" />
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader><SheetTitle>{m.toolsUsed}</SheetTitle></SheetHeader>
        <div className="flex flex-col gap-3 px-4 pb-4">
          {tools.map((tool) => (
            <Collapsible key={tool.id} className="rounded-2xl border">
              <CollapsibleTrigger className="focus-ring flex w-full items-center gap-2 rounded-2xl p-3 text-left font-medium">{ICONS[tool.status]}{tool.name}</CollapsibleTrigger>
              <CollapsibleContent className="flex flex-col gap-3 border-t p-3">
                {tool.input !== undefined && <CodeBlock language={m.request} code={json(tool.input)} />}
                {tool.output !== undefined && <CodeBlock language={m.result} code={json(tool.output)} />}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}

/** Câu gợi ý bấm được. */
export function ChatSuggestions({ items, onSelect, className }: { items: readonly string[]; onSelect: (item: string) => void; className?: string }) {
  return (
    <div className={cn("flex flex-wrap justify-center gap-2", className)}>
      {items.map((item) => <Button key={item} variant="outline" size="sm" onClick={() => onSelect(item)}>{item}</Button>)}
    </div>
  )
}
