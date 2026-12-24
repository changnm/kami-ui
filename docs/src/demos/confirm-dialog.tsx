import { Button, ConfirmDialog, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <ConfirmDialog
      destructive
      title="Remove Lan Pham from the team?"
      description="They lose access to 8 shared projects right away."
      confirmLabel="Remove"
      trigger={<Button variant="destructive">Remove member</Button>}
      onConfirm={() => new Promise<void>((done) => setTimeout(() => { toast.success('Lan Pham was removed'); done(); }, 1200))}
    />
  );
}
