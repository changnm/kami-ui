import { FileTypeIcon } from '@nmeowt/kami-ui';

const FILES = ['report.pdf', 'brief.docx', 'sales.xlsx', 'deck.pptx', 'cover.png', 'song.mp3', 'intro.mp4', 'assets.zip', 'brew.ts', 'notes.txt', 'data.bin'];

export default function Demo() {
  return (
    <ul className="flex flex-wrap justify-center gap-5">
      {FILES.map((name) => (
        <li key={name} className="flex w-20 flex-col items-center gap-1.5 text-xs">
          <FileTypeIcon name={name} className="size-12" />
          {name}
        </li>
      ))}
    </ul>
  );
}
