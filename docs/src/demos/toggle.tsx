import { Toggle } from '@nmeowt/kami-ui';
import { Heart } from 'lucide-react';

export default function Demo() {
  return (
    <Toggle variant="outline" aria-label="Add to favourites"><Heart className="group-aria-pressed/toggle:fill-current" />Favourite</Toggle>
  );
}
