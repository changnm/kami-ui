import { Button, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="outline" onClick={() => toast('Saved', { description: 'Just now' })}>Default</Button>
      <Button variant="outline" onClick={() => toast.success('Message deleted')}>Success</Button>
      <Button variant="outline" onClick={() => toast.error('Could not delete the message')}>Error</Button>
      <Button variant="outline" onClick={() => toast.warning('You are running low on points')}>Warning</Button>
      <Button variant="outline" onClick={() => toast.info('A new version is available')}>Info</Button>
    </div>
  );
}
