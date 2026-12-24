import { PromptInput, SegmentedControl, toast, type PromptFile } from '@nmeowt/kami-ui';
import { useState } from 'react';

const SAMPLE = 'Make a 10-slide presentation about our new coffee line.\n\n- Audience: café owners\n- Tone: warm and short\n- Include a price table and a launch timeline';

export default function Demo() {
  const [text, setText] = useState(SAMPLE);
  const [files, setFiles] = useState<PromptFile[]>([]);
  const [expand, setExpand] = useState<'dialog' | 'sheet'>('dialog');
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-3">
      <SegmentedControl label="Expand into" value={expand} onValueChange={setExpand} options={[{ value: 'dialog', label: 'Dialog' }, { value: 'sheet', label: 'Sheet' }]} />
      <PromptInput
        expand={expand}
        value={text}
        onValueChange={setText}
        files={files}
        onFiles={(picked) => setFiles((f) => [...f, ...picked.map((p) => ({ id: crypto.randomUUID(), name: p.name, file: p }))])}
        onRemoveFile={(id) => setFiles((f) => f.filter((x) => x.id !== id))}
        onSubmit={() => { toast('Sent', { description: text }); setText(''); setFiles([]); }}
      />
    </div>
  );
}
