import { CheckIcon } from "lucide-react"
import { cn } from "./cn.ts"
import { Spinner } from "./spinner.tsx"

/** Các bước của một quy trình. `current` là chỉ số bước đang làm; `busy` hiện vòng quay ở bước đó. */
export function Stepper({ steps, current, busy, orientation = "horizontal", className }: {
  steps: readonly { title: string; description?: string }[]
  current: number
  busy?: boolean
  orientation?: "horizontal" | "vertical"
  className?: string
}) {
  const vertical = orientation === "vertical"
  return (
    <ol className={cn("flex w-full", vertical ? "flex-col gap-4" : "items-start gap-2", className)}>
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={step.title} aria-current={active ? "step" : undefined} className={cn("flex min-w-0 gap-3", vertical ? "items-start" : "flex-1 flex-col items-center text-center")}>
            <div className={cn("flex items-center", !vertical && "w-full")}>
              {!vertical && <span className={cn("h-0.5 flex-1 rounded-full", i === 0 ? "invisible" : done || active ? "bg-brand" : "bg-border")} />}
              <span className={cn("mx-1 grid size-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold", done && "border-brand bg-primary text-primary-foreground", active && "border-brand text-primary", !done && !active && "text-muted-foreground")}>
                {done ? <CheckIcon className="size-4" /> : active && busy ? <Spinner className="size-4" /> : i + 1}
              </span>
              {!vertical && <span className={cn("h-0.5 flex-1 rounded-full", i === steps.length - 1 ? "invisible" : done ? "bg-brand" : "bg-border")} />}
            </div>
            <div className="min-w-0">
              <p className={cn("font-medium", !done && !active && "text-muted-foreground")}>{step.title}</p>
              {step.description && <p className="text-xs text-muted-foreground">{step.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
