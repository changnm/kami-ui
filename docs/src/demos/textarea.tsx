import { Label, Textarea } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="notes">Speaker notes</Label>
      <Textarea id="notes" placeholder="What will you say on this slide?" defaultValue="Start with the 32% growth in the north, then explain the two new stores." />
    </div>
  );
}
