import { cn } from '@nmeowt/kami-ui';
import { BRANDS, setBrand, useBrand } from './brand.ts';
import { useT } from './locale.ts';

export function BrandPicker({ className }: { className?: string }) {
  const t = useT();
  const brand = useBrand();
  return (
    <div role="group" aria-label={t('Try a brand color', 'Thử màu brand')} className={cn('inline-flex flex-wrap justify-center gap-1 rounded-full border bg-background/70 p-1 backdrop-blur', className)}>
      {BRANDS.map((b) => (
        <button key={b.value} type="button" aria-pressed={b.value === brand} onClick={() => setBrand(b.value)} className="focus-ring flex h-8 items-center gap-2 rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground">
          <span className="size-2.5 rounded-full" style={{ background: b.value }} />{b.label}
        </button>
      ))}
    </div>
  );
}
