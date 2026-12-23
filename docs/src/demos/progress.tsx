import { Progress } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Progress value={60} className="w-full max-w-xs" aria-label="Uploading" />
  );
}
