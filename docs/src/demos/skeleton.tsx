import { Card, CardContent, CardHeader, Skeleton, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@nmeowt/kami-ui';
import type { ReactNode } from 'react';

// Match the shape of the content that is coming, so nothing jumps when it arrives.
function Case({ title, wide, children }: { title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section className={wide ? 'flex min-w-0 flex-col gap-3 sm:col-span-2' : 'flex min-w-0 flex-col gap-3'}>
      <h4 className="text-xs font-medium text-muted-foreground">{title}</h4>
      <div aria-busy="true" aria-label={`Loading ${title.toLowerCase()}`}>{children}</div>
    </section>
  );
}

export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl gap-8 sm:grid-cols-2">
      <Case title="Media grid" wide>
        <div className="grid grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="aspect-video w-full rounded-2xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </Case>

      <Case title="List with avatars">
        <div className="flex flex-col gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-2/5" />
              </div>
            </div>
          ))}
        </div>
      </Case>

      <Case title="Text">
        <div className="flex flex-col gap-2">
          <Skeleton className="mb-2 h-6 w-1/2" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      </Case>

      <Case title="Card">
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-3 w-3/4" />
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Skeleton className="h-9 w-28" />
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="h-9 w-full rounded-full" />
          </CardContent>
        </Card>
      </Case>

      <Case title="Form">
        <div className="flex flex-col gap-4">
          {['w-16', 'w-24'].map((label) => (
            <div key={label} className="flex flex-col gap-2">
              <Skeleton className={`h-3 ${label}`} />
              <Skeleton className="h-9 w-full rounded-full" />
            </div>
          ))}
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-9 w-28 self-end rounded-full" />
        </div>
      </Case>

      <Case title="Chat" wide>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-10 w-1/2 self-end rounded-3xl" />
          <div className="flex gap-3">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-2/5" />
            </div>
          </div>
        </div>
      </Case>

      <Case title="Table" wide>
        <Table>
          <TableHeader>
            <TableRow><TableHead>Date</TableHead><TableHead>Order</TableHead><TableHead className="text-right">Amount</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {[0, 1, 2].map((i) => (
              <TableRow key={i}>
                <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                <TableCell><Skeleton className="ml-auto h-4 w-16" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Case>
    </div>
  );
}
