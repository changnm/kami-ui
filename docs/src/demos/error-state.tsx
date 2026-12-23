import { ErrorState, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <ErrorState onRetry={() => toast('Retrying')} />
  );
}
