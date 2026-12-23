import { Button, Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open sheet</SheetTrigger>
      <SheetContent>
        <SheetHeader><SheetTitle>Settings</SheetTitle></SheetHeader>
      </SheetContent>
    </Sheet>
  );
}
