import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Card className="max-w-xs">
      <CardHeader>
        <CardTitle>Standard plan</CardTitle>
        <CardDescription>Renews on the 1st of every month.</CardDescription>
      </CardHeader>
      <CardContent>12,400 credits left.</CardContent>
    </Card>
  );
}
