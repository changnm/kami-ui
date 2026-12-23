'use client';

import { useMessages } from "./i18n.tsx"
import { useEffect, useState } from 'react';
import { ChevronsUpDownIcon, PipetteIcon } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import { Button } from './button.tsx';
import { cn } from './cn.ts';
import { Input } from './input.tsx';
import { Popover, PopoverContent, PopoverTrigger } from './popover.tsx';

const HEX = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i;

function normalizeHex(text: string) {
  const m = HEX.exec(text.trim());
  if (!m) return null;
  const h = m[1].toLowerCase();
  return `#${h.length === 3 ? [...h].map((c) => c + c).join('') : h}`;
}

const toRgb = (hex: string) => {
  const h = (normalizeHex(hex) ?? '#000000').slice(1);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const toHex = (rgb: number[]) => `#${rgb.map((n) => Math.min(255, Math.max(0, Math.round(n) || 0)).toString(16).padStart(2, '0')).join('')}`;

// Ống hút màu chỉ có ở Chrome và Edge trên máy tính.
type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> };

export function ColorPicker({
  value, onChange, ariaLabel, swatches = [], compact, className,
}: {
  value: string;
  onChange: (hex: string) => void;
  ariaLabel: string;
  swatches?: readonly { value: string; label: string }[];
  /** Nút chỉ là một ô màu, cho thanh công cụ hoặc danh sách nhiều màu. */
  compact?: boolean;
  className?: string;
}) {
  const m = useMessages()
  const [mode, setMode] = useState<'hex' | 'rgb'>('hex');
  const Dropper = (globalThis as { EyeDropper?: EyeDropperCtor }).EyeDropper;
  const pick = () => void new Dropper!().open().then((r) => onChange(normalizeHex(r.sRGBHex) ?? value)).catch(() => {});
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);

  return (
    <Popover>
      <PopoverTrigger
        aria-label={`${ariaLabel}: ${value}`}
        className={cn('focus-ring flex items-center gap-2 border border-input bg-background text-sm', compact ? 'size-9 shrink-0 justify-center rounded-xl p-1' : 'h-10 w-full rounded-full px-3', className)}
      >
        <span className={cn('ring-1 ring-foreground/25', compact ? 'size-full rounded-md' : 'size-5 rounded-full')} style={{ background: value }} />
        {!compact && <span className="tabular-nums uppercase">{value.slice(1)}</span>}
      </PopoverTrigger>
      <PopoverContent align="end" aria-label={ariaLabel} className="w-64">
      <div className="kami-color flex flex-col gap-3">
        <HexColorPicker color={value} onChange={onChange} />
        <div className="flex items-center gap-2">
          {Dropper && <Button variant="ghost" size="icon-sm" aria-label={m.pickScreenColor} onClick={pick}><PipetteIcon /></Button>}
          <span aria-hidden className="size-9 shrink-0 rounded-full ring-1 ring-foreground/25" style={{ background: value }} />
          <span className="flex-1 text-sm text-muted-foreground uppercase tabular-nums">{value}</span>
          <Button variant="ghost" size="sm" aria-label={m.inputAs(mode === 'hex' ? 'RGB' : 'HEX')} onClick={() => setMode(mode === 'hex' ? 'rgb' : 'hex')}>{mode.toUpperCase()}<ChevronsUpDownIcon /></Button>
        </div>
        {mode === 'rgb' ? (
          <div className="grid grid-cols-3 gap-2">
            {toRgb(value).map((n, i) => (
              <label key={i} className="flex flex-col items-center gap-1 text-xs text-muted-foreground">
                <Input type="number" min={0} max={255} value={n} onChange={(e) => onChange(toHex(toRgb(value).map((old, k) => (k === i ? Number(e.currentTarget.value) : old))))} className="px-2 text-center text-foreground tabular-nums" />
                {'RGB'[i]}
              </label>
            ))}
          </div>
        ) : (
          <Input
            aria-label={m.hexCode}
            value={draft}
            spellCheck={false}
            onChange={(e) => {
              const text = e.currentTarget.value;
              setDraft(text);
              // chỉ áp dụng khi đủ 6 số, để gõ dở không nhảy màu
              if (text.replace('#', '').length === 6) {
                const hex = normalizeHex(text);
                if (hex) onChange(hex);
              }
            }}
            onBlur={() => {
              const hex = normalizeHex(draft);
              if (hex && hex !== value) onChange(hex);
              else setDraft(value);
            }}
          />
        )}
        {swatches.length > 0 && (
          <div className="grid grid-cols-8 gap-1.5">
            {swatches.map((s) => (
              <button
                key={s.value}
                type="button"
                aria-label={s.label}
                title={s.label}
                aria-pressed={s.value === value}
                onClick={() => onChange(s.value)}
                className="focus-ring aspect-square rounded-full ring-1 ring-foreground/25 aria-pressed:ring-2 aria-pressed:ring-primary"
                style={{ background: s.value }}
              />
            ))}
          </div>
        )}
      </div>
      </PopoverContent>
    </Popover>
  );
}
