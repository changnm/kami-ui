import { Button, SlidePresenter } from '@nmeowt/kami-ui';
import { useState } from 'react';
import { SLIDES, Slide } from '../blocks/sample-slides.tsx';

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <>
      <Button onClick={() => { setIndex(0); setOpen(true); }}>Present</Button>
      <SlidePresenter open={open} onOpenChange={setOpen} count={SLIDES.length} index={index} onIndexChange={setIndex} renderSlide={(i) => <Slide content={SLIDES[i]!.content} />} notes={SLIDES[index]!.note} />
    </>
  );
}
