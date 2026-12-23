import { Badge } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">Archived</Badge>
      <Badge variant="destructive">Error</Badge>
    </div>
  );
}
