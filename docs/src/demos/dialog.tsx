import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Rename presentation</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename presentation</DialogTitle>
          <DialogDescription>People with the share link see the new name too.</DialogDescription>
        </DialogHeader>
        <Input aria-label="Name" defaultValue="Q4 sales review" />
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
