import { SlideRail, moveItem } from '@nmeowt/kami-ui';
import { useState } from 'react';
import { SLIDES, Slide } from '../blocks/sample-slides.tsx';

export default function Demo() {
  const [slides, setSlides] = useState(SLIDES.slice(0, 3));
  const [active, setActive] = useState('s1');
  return (
    <SlideRail
      slides={slides}
      activeId={active}
      renderSlide={(s) => <Slide content={s.content} />}
      onSelect={setActive}
      onReorder={(from, to) => setSlides((all) => moveItem(all, from, to))}
      onDelete={(id) => setSlides((all) => all.filter((s) => s.id !== id))}
      className="max-h-96"
    />
  );
}
