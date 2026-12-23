import { Input } from '@nmeowt/kami-ui';
import { useState, type ComponentType } from 'react';
import { DOCS, GROUP_VI } from '../content.ts';
import { useDocsLocale, useT } from '../locale.ts';

const demos = import.meta.glob<ComponentType>('../demos/*.tsx', { eager: true, import: 'default' });

export function Components() {
  const t = useT();
  const vi = useDocsLocale() === 'vi';
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const found = DOCS.filter((d) => `${d.title} ${vi ? `${d.vi} ${GROUP_VI[d.group]}` : `${d.summary} ${d.group}`}`.toLowerCase().includes(q));
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-8">
      <h1 className="text-4xl font-bold tracking-tight">{t('Components', 'Component')}</h1>
      <p className="mt-2 text-base text-muted-foreground">{DOCS.length} {t('components, each with a live preview and sample code.', 'component, mỗi cái có bản chạy thử và code mẫu.')}</p>
      <Input type="search" aria-label={t('Filter components', 'Lọc component')} placeholder={t('Filter by name', 'Lọc theo tên')} value={query} onChange={(e) => setQuery(e.currentTarget.value)} className="mt-6 max-w-sm" />
      {[...new Set(found.map((d) => d.group))].map((g) => (
        <section key={g} className="mt-12">
          <h2 className="mb-4 text-lg font-semibold">{vi ? GROUP_VI[g] : g}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {found.filter((d) => d.group === g).map((d) => {
              const Demo = demos[`../demos/${d.id}.tsx`];
              return (
                <li key={d.id} className="group relative overflow-hidden rounded-3xl border bg-card transition-all hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
                  {/* Ảnh xem trước: demo thật, thu nhỏ, không tương tác được. */}
                  <div aria-hidden inert className="flex h-40 items-center justify-center overflow-hidden bg-muted/30 bg-dots">
                    <div className="flex w-[125%] shrink-0 scale-[0.72] justify-center px-4 *:max-w-full"><Demo /></div>
                  </div>
                  <a href={`#${d.id}`} className="focus-ring block border-t p-4 after:absolute after:inset-0">
                    <span className="font-semibold">{d.title}</span>
                    <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">{vi ? d.vi : d.summary}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {!found.length && <p className="mt-10 text-muted-foreground">{t('No matching component.', 'Không có component nào khớp.')}</p>}
    </div>
  );
}
