import { Button, Popover, PopoverContent, PopoverTrigger, Progress } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>1,240 points</PopoverTrigger>
      <PopoverContent className="w-64">
        <p className="font-semibold">Standard plan</p>
        <p className="text-muted-foreground">760 of 2,000 points used this month.</p>
        <Progress value={38} aria-label="Points used" />
        <Button size="sm">Buy more points</Button>
      </PopoverContent>
    </Popover>
  );
}
