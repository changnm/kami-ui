import { RichTextEditor } from '@nmeowt/kami-ui/rich-text-editor';
import { useState } from 'react';

export default function Demo() {
  const [value, setValue] = useState('<h2>Release notes</h2><p>Write with <strong>bold</strong>, <em>italic</em> and lists.</p><ul><li><p>Keyboard shortcuts work</p></li></ul>');
  return <RichTextEditor value={value} onValueChange={setValue} placeholder="Write something…" className="w-full max-w-xl" />;
}
