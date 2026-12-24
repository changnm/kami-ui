import { Alert, AlertDescription, AlertTitle } from '@nmeowt/kami-ui';
import { TriangleAlert } from 'lucide-react';

export default function Demo() {
  return (
    <Alert className="max-w-md">
      <TriangleAlert />
      <AlertTitle>120 points left</AlertTitle>
      <AlertDescription>Enough for about 3 short videos. Your plan renews on 1 January.</AlertDescription>
    </Alert>
  );
}
