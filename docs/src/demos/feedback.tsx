import { Feedback, toast } from '@kami/ui';

export default function Demo() {
  return (
    <Feedback onSubmit={(v) => toast(v.rating === 'up' ? 'Thank you' : 'Feedback received')} />
  );
}
