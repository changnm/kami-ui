import { TableSizePicker, toast } from '@kami/ui';

export default function Demo() {
  return <TableSizePicker rows={5} columns={6} onSelect={({ rows, columns }) => toast(`Insert table ${rows} × ${columns}`)} />;
}
