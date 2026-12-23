'use client';

import { NumberField as Base } from '@base-ui/react/number-field';
import { useId, type ReactNode } from 'react';
import { cn } from './cn.ts';

/** Ô số cho panel. Kéo ngang trên nhãn để đổi giá trị. */
export function NumberField({
  label, ariaLabel, value, onChange, min, max, step = 1, suffix, className,
}: {
  label: ReactNode;
  ariaLabel: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <Base.Root id={id} value={value} min={min} max={max} step={step} onValueChange={(v) => v !== null && onChange(v)} className={cn('min-w-0', className)}>
      <Base.Group className="flex h-10 items-center rounded-control border border-input bg-background transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
        <Base.ScrubArea className="flex h-full cursor-ew-resize select-none items-center pr-1 pl-4 text-muted-foreground">
          <label htmlFor={id} className="cursor-ew-resize">{label}</label>
          <Base.ScrubAreaCursor className="text-foreground">↔</Base.ScrubAreaCursor>
        </Base.ScrubArea>
        <Base.Input aria-label={ariaLabel} className="h-full w-full min-w-0 bg-transparent pr-4 pl-1 text-right tabular-nums outline-none" />
        {suffix && <span className="-ml-3 pr-4 text-muted-foreground">{suffix}</span>}
      </Base.Group>
    </Base.Root>
  );
}
