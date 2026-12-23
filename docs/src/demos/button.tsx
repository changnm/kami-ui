import { Button } from '@nmeowt/kami-ui';
import { Copy } from 'lucide-react';

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Save changes</Button>
      <Button variant="outline">Duplicate</Button>
      <Button variant="secondary">Export</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Learn more</Button>
      <Button loading>Saving</Button>
      <Button size="icon" variant="outline" aria-label="Copy"><Copy /></Button>
    </div>
  );
}
