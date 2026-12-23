import { Pagination, PaginationContent, PaginationItem, PaginationLink } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Pagination>
      <PaginationContent>
        {[1, 2, 3].map((n) => (
          <PaginationItem key={n}><PaginationLink href="#pagination" isActive={n === 1}>{n}</PaginationLink></PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  );
}
