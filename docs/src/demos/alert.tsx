import { Alert, AlertDescription, AlertTitle } from '@nmeowt/kami-ui';
import { Info } from 'lucide-react';

export default function Demo() {
  return (
    <Alert className="max-w-sm">
      <Info />
      <AlertTitle>Running low on storage</AlertTitle>
      <AlertDescription>You have used 90%.</AlertDescription>
    </Alert>
  );
}
