import { ScrollArea } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <ScrollArea className="h-32 w-48 rounded-2xl border p-3">
      {Array.from({ length: 20 }, (_, i) => <p key={i}>Trang {i + 1}</p>)}
    </ScrollArea>
  );
}
