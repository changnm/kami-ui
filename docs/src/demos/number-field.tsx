import { NumberField } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [size, setSize] = useState(32);
  return (
    <NumberField label="Size" ariaLabel="Font size" value={size} min={8} onChange={setSize} className="w-40" />
  );
}
