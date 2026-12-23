import { Input, Label } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex max-w-xs flex-col gap-2">
      <Label htmlFor="user">Username</Label>
      <Input id="user" />
    </div>
  );
}
