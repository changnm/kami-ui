import { Button, buttonVariants, toast } from '@nmeowt/kami-ui';
import { ArrowRight, Blocks, Copy, Layers, Palette } from 'lucide-react';
import { BrandPicker } from '../brand-picker.tsx';
import { DOCS } from '../content.ts';
import { useT } from '../locale.ts';
import { Showcase } from '../showcase.tsx';

const INSTALL = 'bun add @nmeowt/kami-ui';
export function Home() {
  const t = useT();
  const features = [
    { icon: Palette, title: t('One variable, a full palette', 'Một biến, cả bộ màu'), text: t('Change --brand and buttons, focus rings, charts and selected states follow, in light and dark.', 'Đổi --brand là nút, viền focus, biểu đồ và nền chọn đổi theo, ở cả sáng và tối.'), href: '#themes', cta: t('Try colors', 'Thử màu') },
    { icon: Layers, title: t('Built on Base UI', 'Nền Base UI'), text: t('Base UI handles keyboard, focus and screen readers.', 'Bàn phím, focus và trình đọc màn hình do Base UI lo.'), href: '#components', cta: t('View components', 'Xem component') },
    { icon: Blocks, title: t('Ready-made screens', 'Màn hình dựng sẵn'), text: t('Dashboard, sign in, settings. Copy the code and swap in your data.', 'Dashboard, đăng nhập, cài đặt. Chép code rồi thay bằng dữ liệu của bạn.'), href: '#blocks', cta: t('View blocks', 'Xem blocks') },
  ];
  const copy = () => navigator.clipboard.writeText(INSTALL).then(() => toast(t('Copied', 'Đã sao chép')), () => toast(t('The browser blocked copying', 'Trình duyệt chặn sao chép')));
  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-grid" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-glow" />

      <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-20 pb-12 text-center md:pt-28">
        <a href="#components" className="focus-ring rise mb-7 inline-flex items-center gap-2 rounded-full border bg-background/70 py-1 pr-3 pl-1 text-xs backdrop-blur hover:bg-accent">
          <span className="rounded-full bg-primary px-2 py-0.5 font-semibold text-primary-foreground">{DOCS.length}</span>
          {t('ready-to-use components', 'component sẵn dùng')}<ArrowRight className="size-3" />
        </a>
        <h1 className="rise text-[2.6rem] leading-[1.14]! font-bold tracking-tight text-balance md:text-7xl">
          {t('One UI for every', 'Giao diện cho mọi')}<br className="max-sm:hidden" /> <span className="whitespace-nowrap">{t('product at', 'sản phẩm')}</span> <span className="text-gradient">KamiMind</span>
        </h1>
        <p className="rise mt-6 max-w-xl text-base text-balance text-muted-foreground md:text-lg" style={{ animationDelay: '80ms' }}>
          {t('Built on', 'Dựng trên')} <a href="https://base-ui.com" target="_blank" rel="noreferrer" className="font-semibold text-foreground underline underline-offset-4">Base UI</a>. {t('Same components, same font, same look; each app differs only in brand color.', 'Cùng component, cùng font, cùng kiểu dáng, mỗi app chỉ khác nhau ở màu brand.')}
        </p>
        <div className="rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: '140ms' }}>
          <a href="#getting-started" className={buttonVariants({ size: 'lg' })}>{t('Get started', 'Bắt đầu')}<ArrowRight /></a>
          <Button variant="outline" size="lg" onClick={copy} className="bg-background/70 font-mono text-sm backdrop-blur" aria-label={`${t('Copy command', 'Sao chép lệnh')}: ${INSTALL}`}>{INSTALL}<Copy className="text-muted-foreground" /></Button>
        </div>
      </section>

      <section aria-label={t('Examples', 'Ví dụ')} className="rise mx-auto max-w-6xl px-4 md:px-8" style={{ animationDelay: '220ms' }}>
        <div className="mb-4 flex justify-center"><BrandPicker /></div>
        <div className="rounded-[28px] border bg-muted/40 p-3 shadow-2xl shadow-brand/10 backdrop-blur md:p-4"><Showcase /></div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-24 md:grid-cols-3 md:px-8">
        {features.map(({ icon: Icon, title, text, href, cta }) => (
          <a key={title} href={href} className="focus-ring group rounded-3xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10 motion-reduce:transform-none">
            <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon className="size-5" /></span>
            <h2 className="mt-5 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-muted-foreground">{text}</p>
            <span className="mt-4 inline-flex items-center gap-1 font-medium text-primary">{cta}<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
          </a>
        ))}
      </section>
    </div>
  );
}
