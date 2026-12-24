import { Sortable, SortableHandle, SortableItem, moveItem } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [items, setItems] = useState(['Problem', 'Launch plan', 'Solution'].map((label) => ({ id: label, label })));
  return (
    <Sortable items={items} onReorder={(from, to) => setItems((all) => moveItem(all, from, to))}>
      <ol className="flex w-full max-w-sm flex-col gap-2">
        {items.map((item) => (
          <SortableItem key={item.id} id={item.id} className="flex items-center gap-2 rounded-xl border bg-card p-2">
            <SortableHandle />
            <span className="text-sm">{item.label}</span>
          </SortableItem>
        ))}
      </ol>
    </Sortable>
  );
}
