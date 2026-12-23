import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename presentation</DialogTitle>
          <DialogDescription>The new name shows up everywhere.</DialogDescription>
        </DialogHeader>
        <Input aria-label="New name" defaultValue="Q4 report" />
        <DialogFooter><Button>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
