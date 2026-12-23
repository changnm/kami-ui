import { Button, ChatMessage, ChatMessages, ChatSuggestions } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [items, setItems] = useState(['Hi there', 'I need a background track', 'Something mellow, about 30 seconds']);
  return (
    <div className="flex h-72 w-full max-w-xl flex-col rounded-2xl border bg-background">
      <ChatMessages>
        {items.map((text, i) => <ChatMessage key={i} from={i % 2 ? 'assistant' : 'user'}>{text}</ChatMessage>)}
      </ChatMessages>
      <div className="flex flex-col items-center gap-2 border-t p-2">
        <ChatSuggestions items={['Make the tempo faster', 'Switch to piano']} onSelect={(s) => setItems((x) => [...x, s])} />
        <Button size="sm" variant="ghost" onClick={() => setItems((x) => [...x, `Message ${x.length + 1}`])}>Add message</Button>
      </div>
    </div>
  );
}
