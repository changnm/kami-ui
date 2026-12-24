import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '@nmeowt/kami-ui';

const CITIES = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Huế', 'Khánh Hòa', 'Lâm Đồng'];

export default function Demo() {
  return (
    <Combobox items={CITIES}>
      <ComboboxInput placeholder="Province or city" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No matching province.</ComboboxEmpty>
        <ComboboxList>{(city: string) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}</ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
