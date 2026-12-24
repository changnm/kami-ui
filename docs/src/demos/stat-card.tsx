import { StatCard } from '@nmeowt/kami-ui';
import { Clapperboard, Coins, Music, Presentation } from 'lucide-react';

export default function Demo() {
  return (
    <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
      <StatCard label="Points used" value="760" change={12} icon={<Coins />} />
      <StatCard label="Videos" value="18" change={-4} icon={<Clapperboard />} />
      <StatCard label="Songs" value="7" change={40} icon={<Music />} />
      <StatCard label="Presentations" value="24" change={9} icon={<Presentation />} />
    </div>
  );
}
