import { Dropzone, FileItem } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Dropzone accept=".pdf,image/*" maxSize={5 * 1024 * 1024} hint="PDF or image, up to 5 MB" onFiles={(f) => setFiles((x) => [...x, ...f])} />
      <FileItem name="contract.pdf" size={482000} progress={60} />
      {files.map((f, i) => <FileItem key={i} name={f.name} size={f.size} onRemove={() => setFiles((x) => x.filter((_, j) => j !== i))} />)}
    </div>
  );
}
