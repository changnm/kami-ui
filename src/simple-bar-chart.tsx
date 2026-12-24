"use client"

import { useState } from 'react'
import { cn } from './cn.ts'
import { useMessages } from './i18n.tsx'

/** The next round number at or above the value, for the top of the axis. */
function niceMax(value: number) {
  const exp = 10 ** Math.floor(Math.log10(value))
  const f = value / exp
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * exp
}

interface Props {
  /** One value per bar, oldest first. */
  values: number[]
  /** What each bar is called under the chart: short ("3 Dec"). */
  labels: string[]
  /** What each bar is called when it is pointed at: in full ("Wednesday, 3 December 2026"). */
  fullLabels?: string[]
  /** How a value reads, with its unit ("12 uses"). */
  format?: (value: number) => string
  /** How an axis tick reads. Ticks have no room for a unit: "1.5K". */
  tick?: (value: number) => string
  /** Whole numbers only (a count): the axis never shows half a use. */
  integer?: boolean
  /** The line said when no bar is pointed at: the highest one, in words. */
  idle?: React.ReactNode
  /** Said in place of the chart when every value is 0. */
  empty?: React.ReactNode
  /** One bar to stand out while none is pointed at; the others are dimmed. */
  focus?: number
  /** The bar colour, as a Tailwind background class. */
  barClass?: string
  className?: string
}

const TICKS = 5
/** Up to this many bars, each is capped in width and labelled under itself. */
const FEW = 7

/**
 * A bar chart that explains itself: a value axis with grid lines, a line above that says what the pointed
 * bar is (or the highest one, when none is), and labels along the bottom. Plain elements, no library.
 */
export function SimpleBarChart({
  values,
  labels,
  fullLabels = labels,
  format = String,
  tick = String,
  integer,
  idle,
  empty,
  focus,
  barClass = 'bg-primary',
  className,
}: Props) {
  const m = useMessages()
  const [active, setActive] = useState<number | null>(null)
  const peak = Math.max(...values, 0)

  if (peak === 0) {
    return (
      <div
        className={cn(
          'flex h-44 items-center justify-center rounded-xl bg-muted/50 px-6 text-center text-sm text-muted-foreground',
          className,
        )}
      >
        {empty ?? m.noData}
      </div>
    )
  }

  const top = niceMax(peak)
  const steps = integer && top <= 2 ? [0, top] : [0, top / 2, top]
  const few = values.length <= FEW
  // The fewer the bars, the further apart: two of them side by side read as one block.
  const spread = values.length <= 3 ? 'gap-20' : 'gap-3'
  const marks = Array.from(
    new Set(
      Array.from({ length: TICKS }, (_, i) => Math.round((i * (values.length - 1)) / (TICKS - 1))),
    ),
  )

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <p aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {active === null ? (
          idle
        ) : (
          <>
            {fullLabels[active]} ·{' '}
            <span className="font-semibold text-foreground">{format(values[active])}</span>
          </>
        )}
      </p>

      <div className="flex gap-2 pt-3">
        <div
          aria-hidden="true"
          className="relative h-44 w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground"
        >
          {steps.map((step) => (
            <span
              key={step}
              className="absolute right-0 -translate-y-1/2"
              style={{ bottom: `${(step / top) * 100}%` }}
            >
              {tick(step)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative h-44">
            {steps.map((step) => (
              <div
                key={step}
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 border-t',
                  step === 0 ? 'border-border' : 'border-dashed border-border/50',
                )}
                style={{ bottom: `${(step / top) * 100}%` }}
              />
            ))}
            <div
              className={cn(
                'absolute inset-0 flex items-end',
                few ? cn('justify-center', spread) : 'gap-[2px]',
              )}
              onPointerLeave={() => setActive(null)}
            >
              {values.map((value, i) => (
                <div
                  key={labels[i] + i}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    'flex h-full min-w-0 flex-1 items-end rounded-sm',
                    few && 'max-w-14',
                    active === i && 'bg-foreground/5',
                  )}
                >
                  <div
                    className={cn(
                      'w-full rounded-t-[3px] transition-opacity',
                      value > 0 ? barClass : 'bg-transparent',
                      (active === null ? focus !== undefined && focus !== i : active !== i) &&
                        'opacity-45',
                    )}
                    style={{ height: `${(value / top) * 100}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          {few ? (
            <div
              aria-hidden="true"
              className={cn(
                'mt-1.5 flex justify-center text-xs text-muted-foreground',
                spread,
              )}
            >
              {labels.map((label, i) => (
                <span key={label + i} className="min-w-0 max-w-14 flex-1 truncate text-center">
                  {label}
                </span>
              ))}
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="relative mt-1.5 h-4 text-xs text-muted-foreground"
            >
              {marks.map((index) => (
                <span
                  key={index}
                  className="absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0 last:-translate-x-full"
                  style={{
                    left:
                      index === 0
                        ? 0
                        : index === values.length - 1
                          ? '100%'
                          : `${((index + 0.5) / values.length) * 100}%`,
                  }}
                >
                  {labels[index]}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
