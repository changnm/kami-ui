import { ColorPicker } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [color, setColor] = useState('#ff5d22');
  return (
    <div className="w-36"><ColorPicker ariaLabel="Text color" value={color} onChange={setColor} /></div>
  );
}
