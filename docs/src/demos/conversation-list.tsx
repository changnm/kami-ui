import { ConversationList, Sidebar, SidebarContent, SidebarProvider, type Conversation } from '@nmeowt/kami-ui';
import { useState } from 'react';

const ago = (days: number) => Date.now() - days * 86_400_000;

export default function Demo() {
  const [items, setItems] = useState<Conversation[]>([
    { id: '1', title: 'Holiday video ideas', updatedAt: ago(0), busy: true },
    { id: '2', title: 'Summer song lyrics', updatedAt: ago(1) },
    { id: '3', title: 'Contract translation', updatedAt: ago(5), pinned: true },
  ]);
  const [active, setActive] = useState('2');
  const patch = (id: string, next: Partial<Conversation>) => setItems((x) => x.map((c) => (c.id === id ? { ...c, ...next } : c)));
  return (
    <SidebarProvider className="min-h-0 justify-center">
      <Sidebar collapsible="none" className="rounded-2xl border">
        <SidebarContent>
          <ConversationList
            items={items}
            activeId={active}
            onSelect={setActive}
            onRename={(id, title) => patch(id, { title })}
            onTogglePin={(id) => patch(id, { pinned: !items.find((c) => c.id === id)?.pinned })}
            onDelete={(id) => setItems((x) => x.filter((c) => c.id !== id))}
          />
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
