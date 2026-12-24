import { Badge } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Ready</Badge>
      <Badge variant="secondary">Rendering 60%</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  );
}
