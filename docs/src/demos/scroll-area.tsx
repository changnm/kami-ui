import { ScrollArea } from '@nmeowt/kami-ui';

const LINES = ['City lights are waking up', 'Coffee steam and morning rain', 'I keep the window open', 'To hear you say my name', 'Slow down, the day is young', 'We have a song to write', 'Every little corner', 'Is humming it tonight', 'City lights are fading', 'But I am wide awake'];

export default function Demo() {
  return (
    <ScrollArea className="h-48 w-64 rounded-2xl border p-3">
      <ol className="flex flex-col gap-2">
        {LINES.map((line, i) => <li key={i} className="flex gap-3"><span className="w-8 shrink-0 tabular-nums text-muted-foreground">0:{String(i * 4).padStart(2, '0')}</span>{line}</li>)}
      </ol>
    </ScrollArea>
  );
}
