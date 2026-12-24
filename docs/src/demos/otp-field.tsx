import { OtpField, toast } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="font-semibold">Check your email</p>
      <p className="text-muted-foreground">We sent a 6-digit code to mi•••@company.vn.</p>
      <OtpField length={6} onValueComplete={(code) => toast(`Verifying ${code}…`)} />
    </div>
  );
}
