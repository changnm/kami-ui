import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@nmeowt/kami-ui';
import { RefreshCw } from 'lucide-react';

export default function Demo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Regenerate" />}><RefreshCw /></TooltipTrigger>
      <TooltipContent>Regenerate this slide · 5 points</TooltipContent>
    </Tooltip>
  );
}
