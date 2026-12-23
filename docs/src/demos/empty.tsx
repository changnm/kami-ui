import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create your first project to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Create project</Button></EmptyContent>
    </Empty>
  );
}
