import { Button, PricingCard, ToggleGroup, ToggleGroupItem, toast } from '@nmeowt/kami-ui';
import { useState } from 'react';

// Prices and features are sample data.
const PLANS = [
  { name: 'Free', month: 0, features: ['100 credits per month', '720p export', '1 project'] },
  { name: 'Standard', month: 9, features: ['5,000 credits per month', '1080p export', 'Unlimited projects', '5 members'] },
  { name: 'Premium', month: 19, features: ['20,000 credits per month', '4K export', 'Priority processing', '20 members'] },
];

export default function Pricing() {
  const [cycle, setCycle] = useState('month');
  return (
    <div className="px-4 py-12 text-center">
      <h3 className="text-3xl font-bold tracking-tight">Choose your plan</h3>
      <ToggleGroup variant="outline" size="sm" className="mt-4" value={[cycle]} onValueChange={(v) => v[0] && setCycle(v[0] as string)} aria-label="Billing cycle">
        <ToggleGroupItem value="month">Monthly</ToggleGroupItem>
        <ToggleGroupItem value="year">Yearly (2 months free)</ToggleGroupItem>
      </ToggleGroup>
      <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <PricingCard
            key={p.name}
            name={p.name}
            price={`$${(cycle === 'year' ? p.month * 10 : p.month).toLocaleString('en-US')}`}
            period={cycle === 'year' ? '/ year' : '/ month'}
            features={p.features}
            featured={i === 1}
            badge={i === 1 ? 'Popular' : undefined}
            action={<Button variant={i === 1 ? 'default' : 'outline'} onClick={() => toast(`Selected ${p.name} (demo)`)}>Choose plan</Button>}
          />
        ))}
      </div>
    </div>
  );
}
