import {
  Button, ColorPicker, DeckCard, GenerationProgress, OutlineEditor, PanelSection, PromptInput, SlideFrame, SlidePresenter,
  SlideRail, TemplatePicker, Textarea, ZoomControl, moveItem, useElementSize, useIsMobile,
} from '@nmeowt/kami-ui';
import { ChartDialog, SlideChart, type SlideChartData } from '@nmeowt/kami-ui/chart-dialog';
import { ArrowLeft, ChartColumn, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SLIDES, Slide, THEMES } from './sample-slides.tsx';

const PHASES = ['Reading your request', 'Writing content', 'Applying the template'];
type Step = 'library' | 'prompt' | 'outline' | 'template' | 'generating' | 'editor';

export default function KamiSlide() {
  const [step, setStep] = useState<Step>('library');
  const [prompt, setPrompt] = useState('');
  const [slides, setSlides] = useState(SLIDES);
  const [themeId, setThemeId] = useState('cam');
  const [accent, setAccent] = useState<string>();
  const [activeId, setActiveId] = useState('s1');
  const [phase, setPhase] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [presenting, setPresenting] = useState(false);
  const [charts, setCharts] = useState<Record<string, SlideChartData>>({});
  const [charting, setCharting] = useState(false);
  const [stageRef, stage] = useElementSize<HTMLDivElement>();
  const mobile = useIsMobile();

  const theme = { ...THEMES.find((t) => t.id === themeId)!, ...(accent && { accent }) };
  const index = Math.max(0, slides.findIndex((s) => s.id === activeId));
  const active = slides[index]!;
  // A slide with a chart draws the chart instead of the text.
  const draw = (s: { id: string; content: string }) => {
    const chart = charts[s.id];
    return chart ? <SlideFrame><SlideChart chart={{ ...chart, title: chart.title || s.content.split('\n')[0]! }} className="size-full p-16 text-[32px]" style={{ background: theme.bg, color: theme.ink }} /></SlideFrame> : <Slide content={s.content} theme={theme} />;
  };
  const update = (patch: Partial<(typeof SLIDES)[number]>) => setSlides((all) => all.map((s) => (s.id === active.id ? { ...s, ...patch } : s)));

  // Simulate slide generation.
  useEffect(() => {
    if (step !== 'generating') return;
    if (phase >= PHASES.length) { setStep('editor'); return; }
    const timer = setTimeout(() => setPhase(phase + 1), 900);
    return () => clearTimeout(timer);
  }, [step, phase]);

  const back = (to: Step) => <Button variant="ghost" size="sm" onClick={() => setStep(to)}><ArrowLeft />Back</Button>;

  return (
    <div className="flex h-[40rem] flex-col bg-background">
      {step === 'library' && (
        <div className="flex flex-col gap-4 overflow-y-auto p-6">
          <div className="flex items-center justify-between"><h3 className="text-xl font-bold">Presentations</h3><Button onClick={() => setStep('prompt')}>New presentation</Button></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <DeckCard title="Launch plan" meta={`${slides.length} slides · today`} status="ready" cover={<Slide content={slides[0]!.content} theme={theme} />} onOpen={() => setStep('editor')} onRename={() => {}} onDuplicate={() => {}} />
            <DeckCard title="Q4 report" meta="Outline only, no slides yet" status="draft" onOpen={() => setStep('outline')} />
          </div>
        </div>
      )}
      {step === 'prompt' && (
        <div className="m-auto flex w-full max-w-2xl flex-col gap-4 p-6">
          <div>{back('library')}</div>
          <h3 className="text-center text-2xl font-bold">What do you want to present?</h3>
          <PromptInput value={prompt} onValueChange={setPrompt} onSubmit={() => setStep('outline')} />
          <Button variant="link" onClick={() => setStep('outline')}>Use the built-in example</Button>
        </div>
      )}
      {step === 'outline' && (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 overflow-y-auto p-6">
          <div className="flex justify-between">{back('prompt')}<Button disabled={!slides.length} onClick={() => setStep('template')}>Choose template</Button></div>
          <OutlineEditor items={slides} onChange={(items) => setSlides(items.map((i) => ({ ...i, note: slides.find((s) => s.id === i.id)?.note ?? '' })))} />
        </div>
      )}
      {step === 'template' && (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 overflow-y-auto p-6">
          <div className="flex justify-between">{back('outline')}<Button onClick={() => { setPhase(0); setStep('generating'); }}>Generate slides</Button></div>
          <TemplatePicker value={themeId} onValueChange={(id) => { setThemeId(id); setAccent(undefined); }} templates={THEMES.map((t) => ({ id: t.id, name: t.name, colors: [t.bg, t.ink, t.accent], cover: <Slide content={slides[0]?.content ?? ''} theme={t} /> }))} />
        </div>
      )}
      {step === 'generating' && (
        <GenerationProgress steps={PHASES} current={phase} className="m-auto p-6"><Button variant="outline" className="self-center" onClick={() => setStep('template')}>Cancel</Button></GenerationProgress>
      )}
      {step === 'editor' && (
        <>
          <header className="flex items-center gap-2 border-b p-2">
            {back('library')}
            <span className="min-w-0 flex-1 truncate font-semibold">Launch plan</span>
            <Button size="sm" variant="ghost" onClick={() => setCharting(true)}><ChartColumn />Chart</Button>
            <ZoomControl value={zoom} onValueChange={setZoom} onFit={() => setZoom(1)} className="max-sm:hidden" />
            <Button size="sm" onClick={() => setPresenting(true)}><Play />Present</Button>
          </header>
          <div className="flex min-h-0 flex-1 max-md:flex-col-reverse">
            <SlideRail
              slides={slides}
              activeId={active.id}
              renderSlide={draw}
              onSelect={setActiveId}
              onReorder={(from, to) => setSlides((all) => moveItem(all, from, to))}
              onDuplicate={(id) => setSlides((all) => all.flatMap((s) => (s.id === id ? [s, { ...s, id: crypto.randomUUID() }] : [s])))}
              onDelete={(id) => { setSlides((all) => all.filter((s) => s.id !== id)); if (id === active.id) setActiveId(slides[index === 0 ? 1 : index - 1]!.id); }}
              onAdd={() => { const id = crypto.randomUUID(); setSlides((all) => [...all, { id, content: '', note: '' }]); setActiveId(id); }}
              orientation={mobile ? 'horizontal' : 'vertical'}
              className="border-r max-md:border-t max-md:border-r-0"
            />
            <div ref={stageRef} className="flex min-h-0 min-w-0 flex-1 overflow-auto bg-muted/40 p-4">
              {/* 100% fits the frame width. */}
              <div className="m-auto shrink-0 shadow-lg" style={{ width: Math.min(stage.width, (stage.height * 16) / 9) * zoom }}>
                {draw(active)}
              </div>
            </div>
            <aside aria-label="Properties" className="w-64 shrink-0 overflow-y-auto border-l max-lg:hidden">
              <PanelSection title="Content"><Textarea aria-label="Slide content" value={active.content} onChange={(e) => update({ content: e.target.value })} className="min-h-32" /></PanelSection>
              <PanelSection title="Speaker notes"><Textarea aria-label="Speaker notes" value={active.note} onChange={(e) => update({ note: e.target.value })} /></PanelSection>
              <PanelSection title="Accent color"><ColorPicker ariaLabel="Accent color" value={theme.accent} onChange={setAccent} /></PanelSection>
            </aside>
          </div>
          <ChartDialog open={charting} onOpenChange={setCharting} value={charts[active.id]} onSubmit={(chart) => setCharts((all) => ({ ...all, [active.id]: chart }))} />
          <SlidePresenter open={presenting} onOpenChange={setPresenting} count={slides.length} index={index} onIndexChange={(i) => setActiveId(slides[i]!.id)} renderSlide={(i) => draw(slides[i]!)} notes={active.note} />
        </>
      )}
    </div>
  );
}
