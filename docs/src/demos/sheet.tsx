import { Button, Label, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Switch } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Share settings</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Share “Q4 sales review”</SheetTitle>
          <SheetDescription>Choose what people with the link can do.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          <Label><Switch defaultChecked />Anyone with the link can view</Label>
          <Label><Switch />Allow downloading</Label>
          <Label><Switch />Show speaker notes</Label>
        </div>
        <SheetFooter><Button>Copy link</Button></SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
