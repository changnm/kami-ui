import { ErrorState, toast } from '@kami/ui';

export default function Demo() {
  return (
    <ErrorState onRetry={() => toast('Retrying')} />
  );
}
