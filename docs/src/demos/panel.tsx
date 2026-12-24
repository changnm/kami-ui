import { ColorPicker, Input, NumberField, PanelSection, PropertyRow, Switch } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [size, setSize] = useState(44);
  const [color, setColor] = useState('#1b2440');
  return (
    <div className="w-72 rounded-2xl border bg-card">
      <PanelSection title="Title">
        <PropertyRow label="Text"><Input aria-label="Text" defaultValue="Revenue by region" /></PropertyRow>
        <PropertyRow label="Size"><NumberField label="px" ariaLabel="Font size" value={size} min={8} onChange={setSize} /></PropertyRow>
        <PropertyRow label="Color"><ColorPicker ariaLabel="Text color" value={color} onChange={setColor} /></PropertyRow>
        <PropertyRow label="Animate"><Switch aria-label="Animate" defaultChecked /></PropertyRow>
      </PanelSection>
    </div>
  );
}
