import { Calendar, type DateRange } from '@nmeowt/kami-ui/calendar';
import { useState } from 'react';

const later = (days: number) => new Date(Date.now() + days * 86_400_000);

export default function Demo() {
  const [date, setDate] = useState<Date | undefined>(later(1));
  const [range, setRange] = useState<DateRange | undefined>({ from: later(-6), to: new Date() });
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-3xl border shadow-sm" />
      <Calendar mode="range" selected={range} onSelect={setRange} className="rounded-3xl border shadow-sm" />
    </div>
  );
}
