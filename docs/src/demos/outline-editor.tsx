import { OutlineEditor, type OutlineItem } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [items, setItems] = useState<OutlineItem[]>([
    { id: '1', content: 'Problem\nMaking slides takes half a day' },
    { id: '2', content: 'Solution\nEnter an idea, get an outline' },
  ]);
  return <OutlineEditor items={items} onChange={setItems} className="w-full max-w-lg" />;
}
