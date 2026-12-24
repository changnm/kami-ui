import { Input, Label } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="deck">Presentation title</Label>
      <Input id="deck" defaultValue="Q4 sales review" />
    </div>
  );
}
