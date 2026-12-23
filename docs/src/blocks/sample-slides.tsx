import { SlideFrame } from '@nmeowt/kami-ui';

export type Theme = { id: string; name: string; bg: string; ink: string; accent: string };

export const THEMES: Theme[] = [
  { id: 'cam', name: 'KamiMind Orange', bg: '#fffaf7', ink: '#1c1410', accent: '#ff5d22' },
  { id: 'dem', name: 'Midnight Blue', bg: '#0f172a', ink: '#f8fafc', accent: '#38bdf8' },
  { id: 'rung', name: 'Forest', bg: '#f4f7f2', ink: '#14261b', accent: '#2f7d4f' },
];

export const SLIDES = [
  { id: 's1', content: 'Launch plan\nKami Slide, Q1', note: 'Welcome everyone and introduce the goals for this session.' },
  { id: 's2', content: 'Problem\nMaking slides takes half a day\nEveryone formats them differently', note: 'Give a real example from the content team.' },
  { id: 's3', content: 'Solution\nEnter an idea, get an outline\nPick a template, edit in place\nExport to PPTX or PDF', note: '' },
  { id: 's4', content: 'Roadmap\nJanuary: internal beta\nMarch: open to customers', note: 'Confirm an owner for each milestone.' },
];

/** Sample slide drawn in HTML. A real app can put a canvas or an image inside <SlideFrame>. */
export function Slide({ content, theme = THEMES[0]!, className }: { content: string; theme?: Theme; className?: string }) {
  const [title, ...lines] = content.split('\n');
  return (
    <SlideFrame className={className}>
      <div className="flex size-full flex-col justify-center gap-10 px-28" style={{ background: theme.bg, color: theme.ink }}>
        <span className="h-3 w-32 rounded-full" style={{ background: theme.accent }} />
        <p className="text-[76px] leading-tight font-bold">{title || 'New slide'}</p>
        {lines.length > 0 && (
          <ul className="flex flex-col gap-4 text-[40px]">
            {lines.map((line, i) => <li key={i} className="opacity-80">{line}</li>)}
          </ul>
        )}
      </div>
    </SlideFrame>
  );
}
