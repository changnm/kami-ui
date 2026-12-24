import { AttachmentCard, type Attachment } from '@nmeowt/kami-ui';
import { useState } from 'react';

const art = (color: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${color}"/><circle cx="400" cy="300" r="140" fill="#fff" opacity=".8"/></svg>`)}`;

const FILES: Attachment[] = [
  { name: 'cover.svg', url: art('#ec683a'), size: 48_200 },
  { name: 'prices.csv', file: new Blob(['Blend,Bag,Price\nMorning,1 kg,$18\nDark,1 kg,$20\n']), size: 46 },
  { name: 'deck.pptx', url: 'https://raw.githubusercontent.com/scanny/python-pptx/master/features/steps/test_files/cht-charts.pptx', size: 77_751 },
];

export default function Demo() {
  const [files, setFiles] = useState(FILES);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-3">
        {files.map((file) => <AttachmentCard key={file.name} attachment={file} onRemove={() => setFiles((all) => all.filter((f) => f !== file))} />)}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {FILES.map((file) => <AttachmentCard key={file.name} variant="message" attachment={file} />)}
      </div>
    </div>
  );
}
