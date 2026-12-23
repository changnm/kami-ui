import { ToggleGroup, ToggleGroupItem } from '@nmeowt/kami-ui';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';

export default function Demo() {
  return (
    <ToggleGroup defaultValue={['left']} variant="outline">
      <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right"><AlignRight /></ToggleGroupItem>
    </ToggleGroup>
  );
}
