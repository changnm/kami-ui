'use client';

import { Toolbar as Base } from '@base-ui/react/toolbar';
import type { ReactNode } from 'react';
import { buttonVariants } from './button.tsx';
import { cn } from './cn.ts';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.tsx';
import { Kbd } from './kbd.tsx';

/** Thanh công cụ: Tab vào một lần, dùng phím mũi tên để di chuyển giữa các nút. */
export function Toolbar({ ariaLabel, children, className }: { ariaLabel: string; children: ReactNode; className?: string }) {
  return <Base.Root aria-label={ariaLabel} className={cn('flex items-center gap-0.5', className)}>{children}</Base.Root>;
}

export function ToolbarButton({
  label, shortcut, icon, showLabel, ...props
}: Omit<Base.Button.Props, 'className' | 'children'> & { label: string; shortcut?: string; icon: ReactNode; showLabel?: boolean }) {
  const button = (
    <Base.Button aria-label={label} className={buttonVariants({ variant: 'ghost', size: showLabel ? 'default' : 'icon' })} {...props}>
      {icon}
      {showLabel && label}
    </Base.Button>
  );
  if (showLabel && !shortcut) return button;
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>
        {label}
        {shortcut && <Kbd>{shortcut}</Kbd>}
      </TooltipContent>
    </Tooltip>
  );
}

export const ToolbarSeparator = () => <Base.Separator className="mx-1.5 h-5 w-px bg-border" />;
