import { Feedback, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Feedback onSubmit={(v) => toast(v.rating === 'up' ? 'Thank you' : 'Feedback received')} />
  );
}
