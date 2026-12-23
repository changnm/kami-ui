import { TemplatePicker } from '@nmeowt/kami-ui';
import { useState } from 'react';
import { Slide, THEMES } from '../blocks/sample-slides.tsx';

export default function Demo() {
  const [value, setValue] = useState('cam');
  return (
    <TemplatePicker
      value={value}
      onValueChange={setValue}
      templates={THEMES.map((t) => ({ id: t.id, name: t.name, colors: [t.bg, t.ink, t.accent], cover: <Slide content="Title" theme={t} /> }))}
      className="w-full max-w-2xl"
    />
  );
}
