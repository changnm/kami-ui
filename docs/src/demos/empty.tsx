import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@nmeowt/kami-ui';
import { Music, Plus } from 'lucide-react';

export default function Demo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><Music /></EmptyMedia>
        <EmptyTitle>No songs yet</EmptyTitle>
        <EmptyDescription>Describe a mood or paste your lyrics, and your first song shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button><Plus />Create a song</Button></EmptyContent>
    </Empty>
  );
}
