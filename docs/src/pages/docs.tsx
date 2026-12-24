import { Tabs, TabsContent, TabsList, TabsTrigger, buttonVariants, cn } from '@nmeowt/kami-ui';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, type ComponentType } from 'react';
import { Code } from '../code.tsx';
import { DOCS, GROUP_VI, type Doc } from '../content.ts';
import { Footer } from '../footer.tsx';
import { GUIDES, type Guide } from '../guides.ts';
import { useDocsLocale, useT } from '../locale.ts';
import { Prompt } from '../prompt.tsx';
import { PropsSection } from '../props-table.tsx';

const demos = import.meta.glob<ComponentType>('../demos/*.tsx', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('../demos/*.tsx', { eager: true, query: '?raw', import: 'default' });

export function useNav() {
  const locale = useDocsLocale();
  const group = (name: string) => (locale === 'vi' ? GROUP_VI[name] : name);
  return [
    { name: locale === 'vi' ? 'Hướng dẫn' : 'Guides', items: GUIDES[locale].map(({ id, title }) => ({ id, title })) },
    ...[...new Set(DOCS.map((d) => d.group))].map((name) => ({ name: group(name), items: DOCS.filter((d) => d.group === name).map(({ id, title }) => ({ id, title })) })),
  ];
}

export function DocsNav({ current }: { current: string }) {
  const t = useT();
  const nav = useNav();
  return (
    <nav aria-label={t('Docs', 'Tài liệu')} className="flex flex-col gap-5">
      {nav.map((g) => (
        <div key={g.name}>
          <h2 className="px-3 pb-1.5 text-xs font-semibold tracking-wider uppercase">{g.name}</h2>
          <ul className="flex flex-col gap-1">
            {g.items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} aria-current={i.id === current ? 'page' : undefined} className="focus-ring block rounded-full px-3 py-1 focus-visible:-outline-offset-2! text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current]:bg-primary-soft aria-[current]:font-medium aria-[current]:text-primary">{i.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function ComponentBody({ doc }: { doc: Doc }) {
  const t = useT();
  const Demo = demos[`../demos/${doc.id}.tsx`];
  const source = sources[`../demos/${doc.id}.tsx`];
  const from = source.match(/from '(@nmeowt\/kami-ui[^']*)'/)?.[1] ?? '@nmeowt/kami-ui';
  return (
    <>
      <Tabs defaultValue="preview">
        <TabsList><TabsTrigger value="preview">{t('Preview', 'Xem thử')}</TabsTrigger><TabsTrigger value="code">Code</TabsTrigger></TabsList>
        <TabsContent value="preview"><div data-preview className="flex min-h-72 items-center justify-center rounded-3xl border bg-dots p-6"><div className="flex w-full justify-center *:max-w-full"><Demo /></div></div></TabsContent>
        <TabsContent value="code"><Code code={source} /></TabsContent>
      </Tabs>
      <h2 className="mt-4 text-lg font-semibold">{t('Use in your app', 'Dùng trong app')}</h2>
      <p>{t('Import from', 'Import từ')} <code>{from}</code>, {t('after following', 'sau khi đã làm theo trang')} <a className="text-primary underline underline-offset-4" href="#getting-started">{t('Getting started', 'Bắt đầu')}</a>.</p>
      <PropsSection id={doc.id} />
    </>
  );
}

function GuideBody({ guide }: { guide: Guide }) {
  const t = useT();
  return (
    <>
      {guide.blocks.map((b, i) => {
        if ('prompt' in b) return <Prompt key={i} text={b.prompt} />;
        if ('h' in b) return <h2 key={i} className="mt-4 text-lg font-semibold">{b.h}</h2>;
        if ('p' in b) return <p key={i} className="leading-relaxed">{b.p}</p>;
        if ('list' in b) return <ul key={i} className="list-disc space-y-1.5 pl-5 leading-relaxed">{b.list.map((t) => <li key={t}>{t}</li>)}</ul>;
        return <Code key={i} code={b.code} />;
      })}
      {guide.id === 'theme' && <p>{t('Try colors live on the', 'Thử màu trực tiếp ở trang')} <a className="text-primary underline underline-offset-4" href="#themes">Themes</a>.</p>}
    </>
  );
}

export function DocsPage({ id }: { id: string }) {
  const locale = useDocsLocale();
  const order = useNav().flatMap((g) => g.items);
  const doc = DOCS.find((d) => d.id === id);
  const guide = doc ? undefined : (GUIDES[locale].find((g) => g.id === id) ?? GUIDES[locale][0]);
  const page = (doc ?? guide)!;
  const at = order.findIndex((i) => i.id === page.id);
  const prev = order[at - 1];
  const next = order[at + 1];
  const aside = useRef<HTMLElement>(null);
  // Keep the current page visible in the side menu, without moving the page itself.
  useEffect(() => {
    const box = aside.current;
    const link = box?.querySelector<HTMLElement>('[aria-current=page]');
    if (!box || !link) return;
    const a = link.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) box.scrollTop += a.top - b.top - box.clientHeight / 2;
  }, [page.id]);
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 md:px-8">
      <aside ref={aside} className="sticky top-14 h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto overscroll-contain py-8 max-md:hidden"><DocsNav current={page.id} /></aside>
      <div className="mx-auto flex w-full max-w-3xl min-w-0 flex-col">
        <article key={page.id} className="flex flex-1 flex-col gap-5 py-10">
          <header>
            <h1 className="text-3xl font-bold tracking-tight">{page.title}</h1>
            {doc && <p className="mt-2 text-base text-muted-foreground">{locale === 'vi' ? doc.vi : doc.summary}</p>}
          </header>
          {doc ? <ComponentBody doc={doc} /> : <GuideBody guide={guide!} />}
          <footer className={cn('mt-8 flex gap-3 border-t pt-5', prev ? 'justify-between' : 'justify-end')}>
            {prev && <a href={`#${prev.id}`} className={buttonVariants({ variant: 'outline' })}><ArrowLeft />{prev.title}</a>}
            {next && <a href={`#${next.id}`} className={buttonVariants({ variant: 'outline' })}>{next.title}<ArrowRight /></a>}
          </footer>
        </article>
        <Footer />
      </div>
    </div>
  );
}
