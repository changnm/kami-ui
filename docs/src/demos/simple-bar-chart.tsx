import { SimpleBarChart } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <SimpleBarChart
      className="w-full max-w-lg"
      values={[12, 30, 18, 44, 27, 36, 21]}
      labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
      format={(n) => `${n} points`}
      idle="Highest: Thursday, 44 points"
    />
  );
}
