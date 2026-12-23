import { Dropzone } from '@nmeowt/kami-ui';
import { ImageCropDialog } from '@nmeowt/kami-ui/image-crop';
import { useState } from 'react';

export default function Demo() {
  const [src, setSrc] = useState<string>();
  const [result, setResult] = useState<string>();
  return (
    <div className="flex flex-col items-center gap-3">
      {result && <img src={result} alt="Cropped image" className="size-24 rounded-full" />}
      <Dropzone accept="image/*" multiple={false} title="Choose an image to crop" onFiles={([f]) => setSrc(URL.createObjectURL(f))} />
      <ImageCropDialog round src={src} onCancel={() => setSrc(undefined)} onDone={(blob) => { setResult(URL.createObjectURL(blob)); setSrc(undefined); }} />
    </div>
  );
}
