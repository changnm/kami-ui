import { OtpField, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <OtpField length={6} onValueComplete={(code) => toast(`Code entered: ${code}`)} />
  );
}
