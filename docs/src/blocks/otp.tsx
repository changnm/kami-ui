import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, OtpField, toast } from '@nmeowt/kami-ui';
import { useState } from 'react';

export default function Otp() {
  const [code, setCode] = useState('');
  return (
    <div className="grid place-items-center bg-muted/40 px-4 py-16">
      <Card className="w-full max-w-sm text-center">
        <CardHeader><CardTitle className="text-xl">Enter verification code</CardTitle><CardDescription>We sent a 6-digit code to your email.</CardDescription></CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <OtpField value={code} onValueChange={setCode} />
          <Button className="w-full" size="lg" disabled={code.length < 6} onClick={() => toast('This is a sample UI')}>Verify</Button>
          <Button variant="link" onClick={() => toast('Code resent (demo)')}>Resend code</Button>
        </CardContent>
      </Card>
    </div>
  );
}
