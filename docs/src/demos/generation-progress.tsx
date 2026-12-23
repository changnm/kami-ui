import { Button, GenerationProgress } from '@nmeowt/kami-ui';
import { useState } from 'react';

const STEPS = ['Reading the document', 'Outlining', 'Writing content'];

export default function Demo() {
  const [current, setCurrent] = useState(1);
  return (
    <GenerationProgress steps={STEPS} current={current}>
      <Button variant="outline" className="self-center" onClick={() => setCurrent((c) => (c + 1) % (STEPS.length + 1))}>Next step</Button>
    </GenerationProgress>
  );
}
