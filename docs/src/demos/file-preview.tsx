import { Button, FilePreview, FileTypeIcon, type PreviewSource } from '@nmeowt/kami-ui';
import { useState } from 'react';

const FILES: PreviewSource[] = [
  { name: 'prices.csv', file: new Blob(['Blend,Bag,Price\nMorning,1 kg,$18\nDark,1 kg,$20\n']) },
  { name: 'brew.ts', file: new Blob(['export const ratio = (coffee: number) => coffee * 16;\n']) },
  // Office files need a public URL: Microsoft's viewer downloads them itself.
  { name: 'deck.pptx', url: 'https://raw.githubusercontent.com/scanny/python-pptx/master/features/steps/test_files/cht-charts.pptx' },
  { name: 'report.docx', url: 'https://calibre-ebook.com/downloads/demos/demo.docx' },
  { name: 'sales.xlsx', url: 'https://raw.githubusercontent.com/pandas-dev/pandas/main/pandas/tests/io/data/excel/test1.xlsx' },
];

export default function Demo() {
  const [source, setSource] = useState(FILES[0]!);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {FILES.map((file) => <Button key={file.name} variant="outline" onClick={() => { setSource(file); setOpen(true); }}><FileTypeIcon name={file.name} className="size-5" />{file.name}</Button>)}
      <FilePreview source={source} open={open} onOpenChange={setOpen} />
    </div>
  );
}
