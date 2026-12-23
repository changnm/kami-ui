import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
      <TooltipContent>A short hint</TooltipContent>
    </Tooltip>
  );
}
