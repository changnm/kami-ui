import { Button, PricingCard } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="w-full max-w-xs">
      <PricingCard featured badge="Popular" name="Standard" price="$9" period="/ month" features={['1080p export', '5 members']} action={<Button>Choose plan</Button>} />
    </div>
  );
}
