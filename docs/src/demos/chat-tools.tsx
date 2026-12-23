import { ChatThinking, ChatTools, type ToolCall } from '@nmeowt/kami-ui';

const TOOLS: ToolCall[] = [
  { id: '1', name: 'search_docs', status: 'done', input: { query: 'pricing' }, output: { found: 3 } },
  { id: '2', name: 'generate_image', status: 'failed', input: { prompt: 'poster' }, output: 'Out of image credits' },
];

export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <ChatThinking active>Reading the document you sent.</ChatThinking>
      <ChatThinking>The user needs pricing, so search the docs first.</ChatThinking>
      <ChatTools tools={[{ id: '0', name: 'web_search', status: 'running' }]} />
      <ChatTools tools={TOOLS} />
    </div>
  );
}
