import { CookieBanner } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [run, setRun] = useState(0);
  return (
    <CookieBanner key={run} inline onChoice={() => setTimeout(() => setRun(run + 1), 1500)} />
  );
}
