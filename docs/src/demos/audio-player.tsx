import { AudioPlayer } from '@nmeowt/kami-ui';

// Generate a 24-second WAV clip so the demo needs no external file.
function tone() {
  const rate = 8000, n = rate * 24;
  const view = new DataView(new ArrayBuffer(44 + n));
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + n, true); text(8, 'WAVEfmt '); view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, rate, true); view.setUint32(28, rate, true);
  view.setUint16(32, 1, true); view.setUint16(34, 8, true); text(36, 'data'); view.setUint32(40, n, true);
  for (let i = 0; i < n; i++) view.setUint8(44 + i, 128 + 40 * Math.sin((2 * Math.PI * [262, 330, 392, 330][Math.floor(i / rate) % 4] * i) / rate));
  return URL.createObjectURL(new Blob([view.buffer], { type: 'audio/wav' }));
}
const SRC = tone();

export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <AudioPlayer src={SRC} title="Summer melody" subtitle="Test tone generated in the browser" downloadable />
      <AudioPlayer variant="compact" src={SRC} title="Compact version" />
    </div>
  );
}
