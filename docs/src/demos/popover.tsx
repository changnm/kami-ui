import { Button, Popover, PopoverContent, PopoverTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Info</PopoverTrigger>
      <PopoverContent>Updated 2 minutes ago.</PopoverContent>
    </Popover>
  );
}
