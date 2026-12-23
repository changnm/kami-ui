import { CHART_CATEGORIES, CHART_TYPE_NAMES, ChartTypeIcon, DEFAULT_CHART, SlideChart, type SlideChartType } from '@nmeowt/kami-ui/chart-dialog';
import { useState } from 'react';

export default function Demo() {
  const [type, setType] = useState<SlideChartType>('bar');
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <SlideChart chart={{ ...DEFAULT_CHART, type, title: CHART_TYPE_NAMES[type] }} className="h-72" />
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-3">
        {CHART_CATEGORIES.map((group) => (
          <div key={group.id} role="group" aria-label={group.label} className="flex flex-col items-center gap-1">
            <div className="flex gap-1">
              {group.types.map((t) => (
                <button key={t} type="button" title={CHART_TYPE_NAMES[t]} aria-label={CHART_TYPE_NAMES[t]} aria-pressed={t === type} onClick={() => setType(t)} className="focus-ring rounded-lg border-2 p-1 hover:bg-muted aria-pressed:border-primary">
                  <ChartTypeIcon type={t} className="h-6 w-9" />
                </button>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">{group.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
