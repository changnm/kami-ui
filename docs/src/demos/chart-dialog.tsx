import { Button } from '@nmeowt/kami-ui';
import { ChartDialog, DEFAULT_CHART, SlideChart } from '@nmeowt/kami-ui/chart-dialog';
import { useState } from 'react';

export default function Demo() {
  const [chart, setChart] = useState(DEFAULT_CHART);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-3">
      <SlideChart chart={chart} className="h-60" />
      <Button onClick={() => setOpen(true)}>Edit chart</Button>
      <ChartDialog open={open} onOpenChange={setOpen} value={chart} onSubmit={setChart} />
    </div>
  );
}
