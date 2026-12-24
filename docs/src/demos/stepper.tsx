import { Button, Stepper } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-5">
      <Stepper current={step} busy steps={[{ title: 'Upload script' }, { title: 'Render scenes' }, { title: 'Download' }]} />
      <Button variant="outline" size="sm" onClick={() => setStep((step + 1) % 4)}>Next step</Button>
    </div>
  );
}
