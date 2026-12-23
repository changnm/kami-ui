import { InputGroup, InputGroupAddon, InputGroupInput } from '@nmeowt/kami-ui';
import { Search } from 'lucide-react';

export default function Demo() {
  return (
    <InputGroup className="max-w-xs">
      <InputGroupAddon><Search /></InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search" />
    </InputGroup>
  );
}
