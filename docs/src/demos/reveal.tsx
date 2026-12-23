import { Button, Reveal } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [run, setRun] = useState(0);
  return (
    <div key={run} className="flex flex-col items-center gap-3">
      <div className="flex gap-3">
        {[0, 1, 2].map((i) => <Reveal key={i} delay={i * 150}><div className="grid size-20 place-items-center rounded-2xl bg-primary-soft text-primary">{i + 1}</div></Reveal>)}
      </div>
      <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>Replay</Button>
    </div>
  );
}
