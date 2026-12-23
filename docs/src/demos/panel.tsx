import { Input, PanelSection, PropertyRow } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="w-64 rounded-2xl border">
      <PanelSection title="Text">
        <PropertyRow label="Name"><Input aria-label="Name" /></PropertyRow>
      </PanelSection>
    </div>
  );
}
