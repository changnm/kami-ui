import { StatCard } from '@nmeowt/kami-ui';
import { Users, Wallet } from 'lucide-react';

export default function Demo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <StatCard label="Users" value="1,280" change={12} icon={<Users />} />
      <StatCard label="Revenue" value="$42K" change={-4} icon={<Wallet />} />
    </div>
  );
}
