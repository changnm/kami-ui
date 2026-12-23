import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '@nmeowt/kami-ui';

const CITIES = ['Hanoi', 'Da Nang', 'Ho Chi Minh City', 'Can Tho'];

export default function Demo() {
  return (
    <Combobox items={CITIES}>
      <ComboboxInput placeholder="Select a city" className="w-56" />
      <ComboboxContent>
        <ComboboxEmpty>No results.</ComboboxEmpty>
        <ComboboxList>{(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}</ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
