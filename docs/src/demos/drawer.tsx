import { Button, Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader><DrawerTitle>Share</DrawerTitle></DrawerHeader>
        <p className="p-4">Swipe down to close.</p>
      </DrawerContent>
    </Drawer>
  );
}
