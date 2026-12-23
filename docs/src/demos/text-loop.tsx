import { TextLoop } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <TextLoop className="text-lg font-medium" messages={['Reading your request…', 'Building scenes…', 'Finishing up…']} />
  );
}
