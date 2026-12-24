import { Button, ShineBorder } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="relative flex w-64 flex-col items-center gap-2 rounded-3xl border bg-card p-6 text-center">
      <p className="font-semibold">Premium</p>
      <p className="text-muted-foreground">4K export and priority rendering.</p>
      <Button size="sm">Upgrade</Button>
      <ShineBorder />
    </div>
  );
}
