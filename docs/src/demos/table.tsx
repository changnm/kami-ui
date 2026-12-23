import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Table>
      <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead></TableRow></TableHeader>
      <TableBody>
        <TableRow><TableCell>Alice</TableCell><TableCell>Admin</TableCell></TableRow>
        <TableRow><TableCell>Ben</TableCell><TableCell>Editor</TableCell></TableRow>
      </TableBody>
    </Table>
  );
}
