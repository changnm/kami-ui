import { SegmentedControl } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [range, setRange] = useState('30d');
  return (
    <SegmentedControl
      label="Range"
      value={range}
      onValueChange={setRange}
      options={[{ value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }, { value: '90d', label: '90 days' }]}
    />
  );
}
