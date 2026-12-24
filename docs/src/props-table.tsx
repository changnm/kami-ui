import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@nmeowt/kami-ui';
import type { Component } from './props-types.ts';
import { Code } from './code.tsx';
import { useDocsLocale, useT } from './locale.ts';
import { PROP_DOCS } from './prop-docs.ts';
import data from './props.json';

const PROPS = data as unknown as Record<string, { components: Component[]; types: string[] }>;

/** Renders `code` between backticks. */
const rich = (text: string) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

function Extends({ list }: { list: Component['extends'] }) {
  const t = useT();
  if (!list.length) return null;
  return (
    <p className="text-muted-foreground">
      {t('Also accepts every prop of', 'Cũng nhận mọi prop của')}{' '}
      {list.map((e, i) => (
        <span key={e.label}>
          {i > 0 && ', '}
          {e.href ? <a className="text-primary underline underline-offset-4" href={e.href} target="_blank" rel="noreferrer">{e.label}</a> : <code>{e.label}</code>}
        </span>
      ))}.
    </p>
  );
}

export function PropsSection({ id }: { id: string }) {
  const t = useT();
  const locale = useDocsLocale();
  const entry = PROPS[id];
  if (!entry?.components.length) return null;
  const detailed = entry.components.filter((c) => c.props.length);
  const rest = entry.components.filter((c) => !c.props.length);
  return (
    <>
      <h2 className="mt-4 text-lg font-semibold">Props</h2>
      {detailed.some((c) => c.props.some((p) => p.required)) && <p className="text-muted-foreground"><span className="text-destructive">*</span> {t('required', 'bắt buộc')}</p>}
      {detailed.map((c) => (
        <section key={c.name} className="flex min-w-0 flex-col gap-2">
          <h3 className="font-mono font-semibold">{c.name}</h3>
          <div className="overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Prop</TableHead>
                  <TableHead>{t('Type', 'Kiểu')}</TableHead>
                  <TableHead>{t('Default', 'Mặc định')}</TableHead>
                  <TableHead>{t('Description', 'Mô tả')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {c.props.map((p) => (
                  <TableRow key={p.name} className="align-top">
                    <TableCell className="font-mono font-medium">{p.name}{p.required && <span className="text-destructive" title={t('required', 'bắt buộc')}>*</span>}</TableCell>
                    <TableCell className="max-w-64 min-w-40 font-mono text-xs break-words whitespace-normal text-muted-foreground">{p.type}</TableCell>
                    <TableCell className="max-w-40 font-mono text-xs break-words whitespace-normal">{p.default ?? '—'}</TableCell>
                    <TableCell className="min-w-52 whitespace-normal">{rich((PROP_DOCS[`${c.name}.${p.name}`] ?? PROP_DOCS[p.name])?.[locale === 'vi' ? 1 : 0] ?? '')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <Extends list={c.extends} />
        </section>
      ))}
      {rest.map((c) => (
        <section key={c.name} className="flex flex-col gap-1">
          <h3 className="font-mono font-semibold">{c.name}</h3>
          {c.extends.length ? <Extends list={c.extends} /> : <p className="text-muted-foreground">{t('Takes only', 'Chỉ nhận')} <code>children</code> {t('and', 'và')} <code>className</code>.</p>}
        </section>
      ))}
      {entry.types.length > 0 && (
        <>
          <h3 className="font-semibold">{t('Types', 'Kiểu dữ liệu')}</h3>
          <Code code={entry.types.join('\n\n')} />
        </>
      )}
    </>
  );
}
