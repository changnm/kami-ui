import { Separator } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="w-full max-w-xs">
      <p className="font-semibold">Summer melody</p>
      <p className="text-muted-foreground">Acoustic pop · 2:48</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>Lyrics</span><Separator orientation="vertical" /><span>Stems</span><Separator orientation="vertical" /><span>Download</span>
      </div>
    </div>
  );
}
