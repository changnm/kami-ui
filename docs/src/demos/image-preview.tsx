import { Button, ImagePreview } from '@nmeowt/kami-ui';
import { useState } from 'react';

const IMAGES = ['#ec683a', '#2f6f5e', '#3b4a7a'].map((color, i) => ({
  name: `slide-${i + 1}.svg`,
  url: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><rect width="1280" height="720" fill="${color}"/><text x="640" y="400" font-size="120" font-family="sans-serif" fill="#fff" text-anchor="middle">Slide ${i + 1}</text></svg>`)}`,
}));

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>View 3 images</Button>
      <ImagePreview images={IMAGES} open={open} onOpenChange={setOpen} />
    </>
  );
}
