import { Slider } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [seconds, setSeconds] = useState(12);
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex justify-between text-sm"><span>Video length</span><span className="tabular-nums text-muted-foreground">{seconds}s</span></div>
      <Slider value={[seconds]} min={4} max={30} aria-label="Video length" onValueChange={(v) => setSeconds(Array.isArray(v) ? v[0]! : v)} />
    </div>
  );
}
