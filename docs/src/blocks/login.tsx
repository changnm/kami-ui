import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Field, FieldGroup, FieldLabel, Input, toast } from '@nmeowt/kami-ui';

export default function Login() {
  return (
    <div className="grid place-items-center bg-muted/40 px-4 py-16">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center"><CardTitle className="text-xl">Sign in</CardTitle><CardDescription>Use your KamiMind account.</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); toast('This is a sample UI, no real sign-in happens'); }}>
            <FieldGroup>
              <Field><FieldLabel htmlFor="l-mail">Email</FieldLabel><Input id="l-mail" type="email" autoComplete="off" placeholder="name@company.com" /></Field>
              <Field><FieldLabel htmlFor="l-pass">Password</FieldLabel><Input id="l-pass" type="password" autoComplete="off" /></Field>
              <Button type="submit" size="lg">Sign in</Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
