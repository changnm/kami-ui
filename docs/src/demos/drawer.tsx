import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger, toast } from '@nmeowt/kami-ui';
import { Link, Mail, MessageCircle } from 'lucide-react';

const WAYS = [
  { label: 'Copy link', icon: <Link /> },
  { label: 'Email', icon: <Mail /> },
  { label: 'Message', icon: <MessageCircle /> },
];

export default function Demo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share</DrawerTitle>
          <DrawerDescription>Swipe down to close.</DrawerDescription>
        </DrawerHeader>
        <div className="grid grid-cols-3 gap-2 p-4">
          {WAYS.map((way) => (
            <Button key={way.label} variant="secondary" className="h-20 flex-col rounded-2xl" onClick={() => toast(way.label)}>
              {way.icon}
              {way.label}
            </Button>
          ))}
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
