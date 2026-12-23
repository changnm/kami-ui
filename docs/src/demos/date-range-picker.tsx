import { DateRangePicker, type DateRange } from '@kami/ui/date-range-picker';
import { useState } from 'react';

export default function Demo() {
  const [range, setRange] = useState<DateRange>();
  return (
    <DateRangePicker value={range} onChange={setRange} />
  );
}
