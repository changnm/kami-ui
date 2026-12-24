import { NumberTicker } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="text-center">
      <NumberTicker value={12480} className="text-5xl font-bold" />
      <p className="mt-1 text-muted-foreground">videos created this month</p>
    </div>
  );
}
