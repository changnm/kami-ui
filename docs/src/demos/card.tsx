import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Progress } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Card className="w-full max-w-xs">
      <CardHeader>
        <CardTitle>Standard plan</CardTitle>
        <CardDescription>Renews on 1 January 2027</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex justify-between"><span>Points left</span><span className="font-semibold tabular-nums">1,240 / 2,000</span></div>
        <Progress value={62} aria-label="Points left" />
      </CardContent>
      <CardFooter><Button className="w-full">Buy more points</Button></CardFooter>
    </Card>
  );
}
