import { Progress } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span className="truncate">product-catalogue.pdf</span>
        <span className="tabular-nums text-muted-foreground">6.2 of 10.4 MB</span>
      </div>
      <Progress value={60} aria-label="Uploading" />
    </div>
  );
}
