import { Badge, Button, ConfirmDialog, DataTable, Dropzone, FileItem, Stepper, formatBytes } from '@nmeowt/kami-ui';
import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';

type Doc = { id: string; name: string; size: number };

export default function Files() {
  const [docs, setDocs] = useState<Doc[]>([{ id: '1', name: 'q4-report.pdf', size: 1_240_000 }, { id: '2', name: 'contract.docx', size: 86_000 }]);
  const [upload, setUpload] = useState<{ name: string; size: number; progress: number }>();

  // Simulated progress. Replace with real upload progress.
  useEffect(() => {
    if (!upload) return;
    const id = setTimeout(() => {
      if (upload.progress < 100) return setUpload({ ...upload, progress: upload.progress + 10 });
      setDocs((d) => [{ id: crypto.randomUUID(), name: upload.name, size: upload.size }, ...d]);
      setUpload(undefined);
    }, 150);
    return () => clearTimeout(id);
  }, [upload]);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-8">
      <Stepper current={upload ? 1 : 0} busy={Boolean(upload)} steps={[{ title: 'Choose file' }, { title: 'Upload' }, { title: 'Done' }]} />
      <Dropzone multiple={false} disabled={Boolean(upload)} maxSize={10 * 1024 * 1024} hint="Up to 10 MB" onFiles={([f]) => setUpload({ name: f.name, size: f.size, progress: 0 })} />
      {upload && <FileItem name={upload.name} size={upload.size} progress={upload.progress} onRemove={() => setUpload(undefined)} />}
      <DataTable
        rows={docs}
        rowKey={(d) => d.id}
        searchable
        pageSize={5}
        columns={[
          { key: 'name', title: 'File name', sortable: true, render: (d) => <span title={d.name} className="block max-w-28 truncate sm:max-w-none">{d.name}</span> },
          { key: 'size', title: 'Size', sortable: true, render: (d) => <Badge variant="secondary">{formatBytes(d.size)}</Badge> },
          { key: 'id', title: '', render: (d) => (
            <ConfirmDialog destructive title="Delete file?" description={d.name} confirmLabel="Delete" onConfirm={() => setDocs((x) => x.filter((i) => i.id !== d.id))} trigger={<Button variant="ghost" size="icon-sm" aria-label={`Delete ${d.name}`}><Trash2 /></Button>} />
          ) },
        ]}
      />
    </div>
  );
}
