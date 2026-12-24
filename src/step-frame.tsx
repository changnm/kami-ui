"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { cn } from "./cn.ts"

const EXIT_MS = 100

export type StepDirection = "forward" | "back"

/** Steps shown in one `StepFrame`: `go` fades the old step out before the next one takes its place. */
export function useStepTransition<T>(initial: T) {
  const [step, setStep] = useState(initial)
  const [direction, setDirection] = useState<StepDirection>("forward")
  const [next, setNext] = useState<{ step: T } | null>(null)

  useEffect(() => {
    if (!next) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = setTimeout(() => {
      setStep(next.step)
      setNext(null)
    }, reduced ? 0 : EXIT_MS)
    return () => clearTimeout(timer)
  }, [next])

  return {
    step,
    /** Where it is heading, for a control that should show the choice at once. */
    target: next ? next.step : step,
    direction,
    leaving: next !== null,
    go: (to: T, way: StepDirection = "forward") => {
      setDirection(way)
      setNext({ step: to })
    },
  }
}

/** Eases to the height of its content, and slides a new step in from the side it was reached from. */
export function StepFrame({
  stepKey,
  leaving,
  direction = "forward",
  className,
  contentClassName,
  children,
}: {
  stepKey: string
  leaving?: boolean
  direction?: StepDirection
  className?: string
  /** Layout of the step itself. */
  contentClassName?: string
  children: React.ReactNode
}) {
  const [seen, setSeen] = useState(stepKey)
  const [entering, setEntering] = useState(false)
  if (seen !== stepKey) {
    setSeen(stepKey)
    setEntering(true)
  }

  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(() => setHeight(element.offsetHeight))
    observer.observe(element)
    return () => observer.disconnect()
  }, [stepKey])

  return (
    // 4px of padding, taken back by the margin, keeps focus rings from being clipped.
    <div data-slot="step-frame" style={height === undefined ? undefined : { height: height + 8 }} className={cn("-m-1 overflow-hidden p-1 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", className)}>
      <div ref={ref} key={stepKey} data-direction={direction} className={cn(contentClassName ?? "flow-root", leaving ? "kami-step-out" : entering && "kami-step-in")}>
        {children}
      </div>
    </div>
  )
}
