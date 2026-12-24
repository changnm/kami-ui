import { Button, StepFrame, useStepTransition } from '@nmeowt/kami-ui';

export default function Demo() {
  const { step, direction, leaving, go } = useStepTransition(1);
  return (
    <StepFrame stepKey={String(step)} direction={direction} leaving={leaving} className="w-full max-w-xs" contentClassName="flex flex-col gap-3">
      <p className="font-semibold">Step {step} of 2</p>
      {step === 2 && <p className="text-muted-foreground">This step is taller, so the frame grows.</p>}
      <Button variant="secondary" onClick={() => (step === 1 ? go(2) : go(1, 'back'))}>{step === 1 ? 'Next' : 'Back'}</Button>
    </StepFrame>
  );
}
