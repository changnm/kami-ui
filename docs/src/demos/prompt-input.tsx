import { PromptInput, toast, type PromptFile } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<PromptFile[]>([]);
  return (
    <PromptInput
      className="max-w-xl"
      value={text}
      onValueChange={setText}
      files={files}
      onFiles={(picked) => setFiles((f) => [...f, ...picked.map((p) => ({ id: crypto.randomUUID(), name: p.name }))])}
      onRemoveFile={(id) => setFiles((f) => f.filter((x) => x.id !== id))}
      onSubmit={() => { toast('Sent', { description: text }); setText(''); setFiles([]); }}
    />
  );
}
