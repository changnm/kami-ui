import { MultiSelect } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [value, setValue] = useState(['English']);
  return (
    <MultiSelect ariaLabel="Languages" className="w-80" options={['English', 'Vietnamese', '日本語', '한국어', '中文']} value={value} onChange={setValue} />
  );
}
