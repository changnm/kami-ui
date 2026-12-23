import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Button, Marquee, NumberTicker, Reveal, ShimmerText } from '@nmeowt/kami-ui';
import { ArrowRight, Languages, Music, Video } from 'lucide-react';

const FEATURES = [[Video, 'Video', 'Turn a description into a short video.'], [Music, 'Music', 'Background tracks to match the mood.'], [Languages, 'Translation', 'Keeps your document formatting.']] as const;

export default function Landing() {
  return (
    <div className="text-center">
      <nav className="flex items-center justify-between border-b px-4 py-3">
        <span className="font-bold">Sample product</span>
        <Button size="sm">Sign up</Button>
      </nav>
      <section className="flex flex-col items-center gap-4 px-4 py-16">
        <ShimmerText className="text-xs font-semibold">Just updated</ShimmerText>
        <h3 className="max-w-xl text-4xl font-bold tracking-tight text-balance">One clear sentence about your product</h3>
        <p className="max-w-md text-muted-foreground">A short paragraph on what users get.</p>
        <Button size="lg">Try it<ArrowRight /></Button>
      </section>
      <Marquee className="border-y py-4 text-muted-foreground" duration={20}>
        {['Marketing', 'Education', 'Retail', 'Media', 'Travel'].map((t) => <span key={t} className="px-6 font-semibold">{t}</span>)}
      </Marquee>
      <section className="grid gap-4 px-4 py-12 md:grid-cols-3">
        {FEATURES.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 120}>
            <div className="h-full rounded-3xl border bg-card p-6 text-left">
              <span className="grid size-10 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon className="size-5" /></span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="text-muted-foreground">{text}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <p className="pb-8"><NumberTicker value={1200} className="text-4xl font-bold" /><span className="block text-muted-foreground">sample creations every day</span></p>
      <div className="mx-auto max-w-xl px-4 pb-12 text-left">
        <Accordion>
          <AccordionItem value="a"><AccordionTrigger>Is there a free trial?</AccordionTrigger><AccordionContent>Yes. Put your answer here.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger>How do I cancel my plan?</AccordionTrigger><AccordionContent>Put your answer here.</AccordionContent></AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
