import { ColorPicker } from '@nmeowt/kami-ui';
import { BrandPicker } from '../brand-picker.tsx';
import { setBrand, useBrand } from '../brand.ts';
import { Code } from '../code.tsx';
import { Showcase } from '../showcase.tsx';
import { useT } from '../locale.ts';

const TOKENS = ['brand', 'primary', 'primary-foreground', 'primary-soft', 'background', 'foreground', 'card', 'muted', 'muted-foreground', 'accent', 'border', 'input', 'destructive', 'chart-1', 'chart-3', 'chart-5'];

export function Themes() {
  const t = useT();
  const brand = useBrand();
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Themes</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{t('Pick a brand color and the whole site follows, in light and dark. Then copy one line of CSS into your app.', 'Chọn màu brand, cả site đổi theo ở cả giao diện sáng và tối. Ưng rồi thì chép một dòng CSS vào app.')}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <BrandPicker />
        <div className="w-36"><ColorPicker ariaLabel={t('Custom brand color', 'Màu brand tùy chọn')} value={brand} onChange={setBrand} /></div>
      </div>
      <div className="mt-4 max-w-xl"><Code code={`:root { --brand: ${brand}; }`} /></div>
      <div className="mt-10"><Showcase /></div>
      <h2 className="mt-8 mb-3 text-lg font-semibold">{t('Color tokens', 'Token màu')}</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {TOKENS.map((t) => (
          <li key={t}><div className="h-14 rounded-xl border" style={{ background: `var(--${t})` }} /><code className="mt-1 block text-xs text-muted-foreground">--{t}</code></li>
        ))}
      </ul>
    </div>
  );
}
