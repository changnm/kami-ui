import {
  ArtifactCard, ArtifactPanel, ArtifactSplit, Button, ChatMessage, ChatMessages, ChatSuggestions, ChatThinking, ChatTyping, ConversationList, CopyButton, PromptInput,
  Sidebar, SidebarContent, SidebarHeader, SidebarInset, SidebarProvider, SidebarTrigger, TextLoop, useSidebar, type Artifact, type Conversation,
} from '@nmeowt/kami-ui';
import { Markdown } from '@nmeowt/kami-ui/markdown';
import { SquarePen } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANDING_HTML } from './sample-artifact.ts';

type Message = { id: number; from: 'user' | 'assistant'; text: string; artifact?: Artifact };

// Sample reply, typed out to simulate streaming. Replace with your API.
const REPLY = `Here is an outline for a **30-second** video:

1. Open with a problem your viewer has.
2. Show the product solving it.
3. Close with an invitation to try it.

Want me to write the script too?`;
// Asking about a "page" or "web" gets a sample reply with an artifact.
const wantsPage = (text: string) => /page|web|landing|html/i.test(text);
const ago = (days: number) => Date.now() - days * 86_400_000;

function NewChatButton({ onClick }: { onClick: () => void }) {
  const { setOpenMobile } = useSidebar();
  return <Button variant="outline" onClick={() => { onClick(); setOpenMobile(false); }}><SquarePen />New chat</Button>;
}

export default function ChatApp() {
  const [chats, setChats] = useState<Conversation[]>([
    { id: 'a', title: 'Holiday video ideas', updatedAt: ago(0) },
    { id: 'b', title: 'Summer song lyrics', updatedAt: ago(1) },
    { id: 'c', title: 'Contract translation', updatedAt: ago(6), pinned: true },
  ]);
  const [active, setActive] = useState('a');
  const [threads, setThreads] = useState<Record<string, Message[]>>({});
  const [draft, setDraft] = useState('');
  const [streaming, setStreaming] = useState<string>();
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const messages = threads[active] ?? [];
  const busy = streaming === active;
  const [openId, setOpenId] = useState<string>();
  const [maximized, setMaximized] = useState(false);
  const opened = messages.find((m) => m.artifact?.id === openId)?.artifact;

  const stop = () => {
    clearInterval(timer.current);
    setStreaming(undefined);
    setThreads((t) => Object.fromEntries(Object.entries(t).map(([chat, list]) => [chat, list.map((m) => (m.artifact?.streaming ? { ...m, artifact: { ...m.artifact, streaming: false } } : m))])));
  };
  useEffect(() => () => clearInterval(timer.current), []);

  const send = (text: string) => {
    stop();
    const chat = active;
    const id = Date.now();
    setDraft('');
    setStreaming(chat);
    const page = wantsPage(text);
    const reply = page ? 'Here is the landing page I built for you.' : REPLY;
    const artifact: Artifact | undefined = page ? { id: String(id), title: 'Landing page', type: 'html', content: '', streaming: true } : undefined;
    setThreads((t) => ({ ...t, [chat]: [...(t[chat] ?? []), { id, from: 'user', text }, { id: id + 1, from: 'assistant', text: '', artifact }] }));
    if (artifact) setOpenId(artifact.id);
    const patch = (next: (m: Message) => Message) => setThreads((t) => ({ ...t, [chat]: t[chat].map((m) => (m.id === id + 1 ? next(m) : m)) }));
    const total = reply.length + (page ? LANDING_HTML.length / 4 : 0);
    let length = -30; // short pause before the first character
    timer.current = setInterval(() => {
      length += 3;
      const done = length >= total;
      if (length > 0) {
        const content = LANDING_HTML.slice(0, Math.max(0, length - reply.length) * 4);
        patch((m) => ({ ...m, text: reply.slice(0, length), artifact: m.artifact && { ...m.artifact, content, streaming: !done } }));
      }
      if (done) stop();
    }, 30);
  };

  const newChat = () => {
    const id = String(Date.now());
    setChats((c) => [{ id, title: 'New chat', updatedAt: Date.now() }, ...c]);
    setActive(id);
  };

  return (
    <SidebarProvider className="h-dvh min-h-0">
      <Sidebar collapsible="offcanvas">
        <SidebarHeader><NewChatButton onClick={newChat} /></SidebarHeader>
        <SidebarContent>
          <ConversationList
            items={chats.map((c) => ({ ...c, busy: c.id === streaming }))}
            activeId={active}
            onSelect={setActive}
            onRename={(id, title) => setChats((x) => x.map((c) => (c.id === id ? { ...c, title } : c)))}
            onTogglePin={(id) => setChats((x) => x.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)))}
            onDelete={(id) => { if (id === streaming) stop(); setChats((x) => x.filter((c) => c.id !== id)); if (id === active) setActive(''); }}
          />
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-h-0 min-w-0">
        <ArtifactSplit
          maximized={maximized}
          panel={opened && (
            <ArtifactPanel artifact={opened} maximized={maximized} onToggleMaximize={() => setMaximized(!maximized)} onClose={() => { setOpenId(undefined); setMaximized(false); }} />
          )}
        >
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <span className="truncate font-medium">{chats.find((c) => c.id === active)?.title ?? 'Kami Chat'}</span>
        </header>
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
            <h1 className="text-2xl font-bold tracking-tight">What would you like to do today?</h1>
            <ChatSuggestions items={['Outline a video', 'Make a landing page', 'Write song lyrics']} onSelect={send} />
          </div>
        ) : (
          <ChatMessages key={active}>
            {messages.map((m) => (
              <ChatMessage key={m.id} from={m.from} actions={m.from === 'assistant' && m.text && !(busy && m === messages.at(-1)) ? <CopyButton text={m.text} /> : undefined}>
                {m.from === 'user' ? m.text : m.text ? (
                  <div className="flex flex-col gap-2">
                    <ChatThinking>{m.artifact ? 'A compact page: headline, try-it button and three highlights.' : 'Split the video into three parts so it is easy to produce.'}</ChatThinking>
                    <Markdown>{m.text}</Markdown>
                    {m.artifact && <ArtifactCard artifact={m.artifact} active={openId === m.artifact.id} onOpen={() => setOpenId(m.artifact!.id)} />}
                  </div>
                ) : busy && m === messages.at(-1) ? (
                  <div className="flex items-center gap-2 text-xs"><ChatTyping /><TextLoop messages={['Reading your request…', 'Drafting…']} interval={900} /></div>
                ) : <span className="text-muted-foreground">Stopped.</span>}
              </ChatMessage>
            ))}
          </ChatMessages>
        )}
        <div className="mx-auto w-full max-w-3xl p-3">
          <PromptInput value={draft} onValueChange={setDraft} onSubmit={() => send(draft.trim())} busy={busy} onStop={stop} />
        </div>
        </ArtifactSplit>
      </SidebarInset>
    </SidebarProvider>
  );
}
