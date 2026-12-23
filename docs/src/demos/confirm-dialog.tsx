import { Button, ConfirmDialog, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <ConfirmDialog
      destructive
      title="Delete project?"
      description="This cannot be undone."
      confirmLabel="Delete"
      trigger={<Button variant="destructive">Delete project</Button>}
      onConfirm={() => new Promise<void>((done) => setTimeout(() => { toast('Deleted (demo)'); done(); }, 1200))}
    />
  );
}
