import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@nmeowt/kami-ui';

const ITEMS = [{ value: '16:9', label: 'Landscape 16:9' }, { value: '9:16', label: 'Vertical 9:16' }, { value: '1:1', label: 'Square 1:1' }];

export default function Demo() {
  return (
    <Select items={ITEMS} defaultValue="16:9">
      <SelectTrigger className="w-56" aria-label="Aspect ratio"><SelectValue /></SelectTrigger>
      <SelectContent>
        {ITEMS.map((i) => <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
