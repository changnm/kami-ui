import { Input, Label } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="email">Work email</Label>
      <Input id="email" type="email" autoComplete="email" placeholder="minh.tran@company.vn" />
    </div>
  );
}
