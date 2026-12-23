import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@nmeowt/kami-ui';

const ITEMS = [{ value: 'vi', label: 'Vietnamese' }, { value: 'en', label: 'English' }];

export default function Demo() {
  return (
    <Select items={ITEMS} defaultValue="en">
      <SelectTrigger className="w-48" aria-label="Language"><SelectValue /></SelectTrigger>
      <SelectContent>
        {ITEMS.map((i) => <SelectItem key={i.value} value={i.value}>{i.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
