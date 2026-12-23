import { ZoomControl } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Demo() {
  const [zoom, setZoom] = useState(1);
  return <ZoomControl value={zoom} onValueChange={setZoom} onFit={() => setZoom(1)} />;
}
