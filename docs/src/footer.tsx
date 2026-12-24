import { cn } from '@nmeowt/kami-ui';
import pkg from '../../package.json';
import { GITHUB, NPM } from './links.tsx';
import { useT } from './locale.ts';

export function Footer({ className }: { className?: string }) {
  const t = useT();
  return (
    <footer className={cn('border-t py-6 text-center text-muted-foreground', className)}>
      Kami UI {pkg.version} · {t('The KamiMind UI library', 'Thư viện giao diện của KamiMind')} · <a href={GITHUB} target="_blank" rel="noreferrer" className="focus-ring rounded-sm underline-offset-4 hover:underline">GitHub</a> · <a href={NPM} target="_blank" rel="noreferrer" className="focus-ring rounded-sm underline-offset-4 hover:underline">npm</a>
    </footer>
  );
}
