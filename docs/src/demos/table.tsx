import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Table>
      <TableHeader>
        <TableRow><TableHead>Date</TableHead><TableHead>Order</TableHead><TableHead className="text-right">Amount</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        {[['01/12/2026', 'Standard plan', '199.000 ₫'], ['14/11/2026', '500 extra points', '99.000 ₫'], ['01/11/2026', 'Standard plan', '199.000 ₫']].map(([date, order, amount]) => (
          <TableRow key={date}><TableCell>{date}</TableCell><TableCell>{order}</TableCell><TableCell className="text-right tabular-nums">{amount}</TableCell></TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
