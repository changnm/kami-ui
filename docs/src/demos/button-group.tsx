import { Button, ButtonGroup } from '@nmeowt/kami-ui';
import { ChevronDown, Download } from 'lucide-react';

export default function Demo() {
  return (
    <ButtonGroup>
      <Button variant="outline"><Download />Export PPTX</Button>
      <Button variant="outline" size="icon" className="size-10" aria-label="Other formats"><ChevronDown /></Button>
    </ButtonGroup>
  );
}
