'use client';

import type { ReactNode } from 'react';
import { cn } from './cn.ts';

/** Một nhóm trong panel thuộc tính. */
export function PanelSection({ title, children, className }: { title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('border-b border-border px-4 py-4 last:border-b-0', className)}>
      <h3 className="mb-2.5 font-semibold">{title}</h3>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

/** Một dòng: nhãn bên trái, control bên phải. */
export function PropertyRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="grid min-h-10 grid-cols-[5rem_minmax(0,1fr)] items-center gap-2">
      <span className="text-muted-foreground">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
