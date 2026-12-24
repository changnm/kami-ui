import { Button, ChatMessage, ChatMessages, ChatSuggestions, ChatTyping, CopyButton } from '@nmeowt/kami-ui';
import { useState } from 'react';

const COVER = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#ec683a"/><circle cx="400" cy="300" r="140" fill="#fff" opacity=".8"/></svg>')}`;
const FILES = [
  { name: 'cover.svg', url: COVER, size: 48_200 },
  { name: 'brief.txt', file: new Blob(['A 30-second intro for our new coffee line.']), size: 42 },
];
const ANSWER = 'Sure, here are three short title ideas for your video.';

export default function Demo() {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="flex h-112 w-full max-w-xl flex-col rounded-2xl border bg-background">
      <ChatMessages>
        <ChatMessage from="user" attachments={FILES}>Help me title my product intro video.</ChatMessage>
        <ChatMessage from="assistant" actions={<CopyButton text={ANSWER} />}>{ANSWER}</ChatMessage>
        {sent.map((text, i) => <ChatMessage key={i} from="user">{text}</ChatMessage>)}
        {sent.length > 0 && <ChatMessage from="assistant"><ChatTyping /></ChatMessage>}
      </ChatMessages>
      <div className="flex flex-col items-center gap-2 border-t p-2">
        <ChatSuggestions items={['Make them shorter', 'Add a tagline']} onSelect={(s) => setSent((x) => [...x, s])} />
        <Button size="sm" variant="ghost" onClick={() => setSent([])}>Reset</Button>
      </div>
    </div>
  );
}
