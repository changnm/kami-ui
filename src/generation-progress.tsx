"use client"

/* Màn chờ sinh nội dung nhiều bước, báo thêm khi một bước lâu hơn thường lệ. */
import { useMessages } from "./i18n.tsx"
import { useEffect, useState, type ReactNode } from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "./cn.ts"
import { Spinner } from "./spinner.tsx"

export function GenerationProgress({
  steps, current, slowAfter = 15_000, slowHint, children, className,
}: {
  steps: readonly string[]
  /** Bước đang chạy, đếm từ 0. Bằng `steps.length` là xong. */
  current: number
  slowAfter?: number
  slowHint?: string
  /** Phần xem trước hoặc nút hủy. */
  children?: ReactNode
  className?: string
}) {
  const m = useMessages()
  const [slow, setSlow] = useState(false)
  const done = current >= steps.length
  useEffect(() => {
    setSlow(false)
    if (done) return
    const timer = setTimeout(() => setSlow(true), slowAfter)
    return () => clearTimeout(timer)
  }, [current, done, slowAfter])

  return (
    <div role="status" className={cn("mx-auto flex w-full max-w-md flex-col gap-5", className)}>
      <ol className="flex flex-col gap-3">
        {steps.map((step, i) => (
          <li key={step} aria-current={i === current ? "step" : undefined} className={cn("flex items-center gap-3 text-sm", i > current && "text-muted-foreground", i === current && "font-medium")}>
            <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full border", i < current && "border-primary bg-primary text-primary-foreground", i === current && "border-primary text-primary")}>
              {i < current ? <CheckIcon className="size-3.5" /> : i === current ? <Spinner className="size-3.5" aria-hidden /> : <span className="text-xs">{i + 1}</span>}
            </span>
            {step}
            {i < current && <span className="sr-only">{m.stepDone}</span>}
          </li>
        ))}
      </ol>
      {children}
      {slow && !done && <p className="text-center text-xs text-muted-foreground">{slowHint ?? m.slowHint}</p>}
    </div>
  )
}
