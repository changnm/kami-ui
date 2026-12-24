import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, toast } from '@nmeowt/kami-ui';
import { Copy, Link } from 'lucide-react';

export default function Demo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon><Link /></InputGroupAddon>
      <InputGroupInput aria-label="Share link" readOnly value="kamimind.ai/s/q4-sales-review" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="Copy link" size="icon-xs" onClick={() => toast.success('Link copied')}><Copy /></InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
