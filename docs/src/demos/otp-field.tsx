import { OtpField, toast } from '@kami/ui';

export default function Demo() {
  return (
    <OtpField length={6} onValueComplete={(code) => toast(`Code entered: ${code}`)} />
  );
}
