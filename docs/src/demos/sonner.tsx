import { Button, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Button variant="outline" onClick={() => toast.success('Saved', { description: 'Just now' })}>Show toast</Button>
  );
}
