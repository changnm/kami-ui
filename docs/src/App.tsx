import { Button, buttonVariants, Kbd, Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, cn, useTheme } from '@nmeowt/kami-ui';
import { CommandDialog, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@nmeowt/kami-ui/command';
import { Menu, Moon, Search, Sun } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { useDocsLocale, setLocale, useT } from './locale.ts';
import { Flag } from './flags.tsx';
import { Logo } from './logo.tsx';
import pkg from '../../package.json';
import ChatApp from './blocks/chat.tsx';
import { Blocks } from './pages/blocks.tsx';
import { Components } from './pages/components.tsx';
import { DocsNav, DocsPage, useNav } from './pages/docs.tsx';
import { Home } from './pages/home.tsx';
import { Themes } from './pages/themes.tsx';
import { GITHUB, GitHubIcon, NPM, NpmIcon } from './links.tsx';

const PAGES = { home: Home, components: Components, blocks: Blocks, themes: Themes };

const useHash = () =>
  useSyncExternalStore(
    (l) => { addEventListener('hashchange', l); return () => removeEventListener('hashchange', l); },
    () => decodeURIComponent(location.hash.slice(1)),
  );

export function App() {
  const t = useT();
  const locale = useDocsLocale();
  const nav = useNav();
  const links = [
    { id: 'getting-started', title: t('Docs', 'Tài liệu') },
    { id: 'components', title: t('Components', 'Component') },
    { id: 'blocks', title: 'Blocks' },
    { id: 'themes', title: 'Themes' },
  ];
  const titles: Record<string, string> = Object.fromEntries([...links, ...nav.flatMap((g) => g.items)].map((i) => [i.id, i.title]));
  const [theme, setTheme] = useTheme();
  const dark = theme === 'dark';
  const id = useHash() || 'home';
  const Page = PAGES[id as keyof typeof PAGES];
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    scrollTo(0, 0);
    setMenu(false);
    setSearch(false);
  }, [id]);

  const title = id === 'home' || !titles[id] ? 'Kami UI' : `${titles[id]} | Kami UI`;
  useEffect(() => { document.title = title; }, [title]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setSearch((v) => !v); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  if (id === 'demo-chat') return <ChatApp />;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-4 md:px-8">
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label={t('Open menu', 'Mở menu')} />}><Menu /></SheetTrigger>
            <SheetContent side="left" className="overflow-y-auto">
              <SheetHeader><SheetTitle>Kami UI</SheetTitle></SheetHeader>
              <div className="px-3 pb-8">
                <ul className="mb-5">{links.map((l) => <li key={l.id}><a href={`#${l.id}`} className="block rounded-full px-3 py-1.5 font-medium hover:bg-accent">{l.title}</a></li>)}</ul>
                <DocsNav current={id} />
              </div>
            </SheetContent>
          </Sheet>
          <a href="#home" className="focus-ring mr-4 flex items-center gap-2 rounded-full text-base font-bold whitespace-nowrap">
            <Logo className="size-6" />Kami UI
          </a>
          <nav aria-label={t('Main', 'Chính')} className="flex gap-1 max-md:hidden">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} aria-current={l.id === id || (l.id === 'getting-started' && !Page) ? 'page' : undefined} className={cn('focus-ring rounded-full px-3 py-1.5 text-muted-foreground hover:text-foreground aria-[current]:bg-muted aria-[current]:text-foreground aria-[current]:font-medium')}>{l.title}</a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Button variant="outline" size="sm" onClick={() => setSearch(true)} className="text-muted-foreground"><Search /><span className="max-sm:sr-only">{t('Search', 'Tìm kiếm')}</span><Kbd className="max-sm:hidden">⌘K</Kbd></Button>
            <Button variant="ghost" size="icon" lang={locale === 'en' ? 'vi' : 'en'} aria-label={t('Chuyển sang tiếng Việt', 'Switch to English')} onClick={() => setLocale(locale === 'en' ? 'vi' : 'en')}><Flag locale={locale === 'en' ? 'vi' : 'en'} /></Button>
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'max-sm:hidden')}><GitHubIcon /></a>
            <a href={NPM} target="_blank" rel="noreferrer" aria-label="npm" className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'max-sm:hidden')}><NpmIcon /></a>
            <Button variant="ghost" size="icon" aria-label={dark ? t('Light theme', 'Giao diện sáng') : t('Dark theme', 'Giao diện tối')} onClick={() => setTheme(dark ? 'light' : 'dark')}>{dark ? <Sun /> : <Moon />}</Button>
          </div>
        </div>
      </header>

      <CommandDialog open={search} onOpenChange={setSearch} title={t('Search', 'Tìm kiếm')} description={t('Find a page or component', 'Tìm trang hoặc component')}>
        <Command>
          <CommandInput placeholder={t('Find a page or component', 'Tìm trang hoặc component')} />
          <CommandList>
            <CommandEmpty>{t('No matching page.', 'Không có trang nào khớp.')}</CommandEmpty>
            {nav.map((g) => (
              <CommandGroup key={g.name} heading={g.name}>
                {g.items.map((i) => <CommandItem key={i.id} value={`${i.title} ${i.id}`} onSelect={() => { location.hash = i.id; setSearch(false); }}>{i.title}</CommandItem>)}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>

      <main className="flex-1">{Page ? <Page /> : <DocsPage id={id} />}</main>

      <footer className="border-t py-6 text-center text-muted-foreground">Kami UI {pkg.version} · {t('The KamiMind UI library', 'Thư viện giao diện của KamiMind')} · <a href={GITHUB} target="_blank" rel="noreferrer" className="focus-ring rounded-sm underline-offset-4 hover:underline">GitHub</a> · <a href={NPM} target="_blank" rel="noreferrer" className="focus-ring rounded-sm underline-offset-4 hover:underline">npm</a></footer>
    </div>
  );
}
