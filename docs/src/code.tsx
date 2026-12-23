import { CodeBlock } from '@nmeowt/kami-ui';

export function Code({ code, filename }: { code: string; filename?: string }) {
  const text = code.trim();
  const language = text.startsWith(':root') || text.startsWith('@import') ? 'css' : /^(bun|npm|cd) /.test(text) ? 'bash' : 'tsx';
  return <CodeBlock code={text} language={language} filename={filename} lineNumbers={language === 'tsx' && text.includes('\n')} collapsedLines={24} />;
}
