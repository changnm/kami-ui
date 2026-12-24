import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#pagination" /></PaginationItem>
        {[1, 2, 3].map((n) => (
          <PaginationItem key={n}><PaginationLink href="#pagination" isActive={n === 2}>{n}</PaginationLink></PaginationItem>
        ))}
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationLink href="#pagination">12</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#pagination" /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
