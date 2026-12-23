import {
  Avatar, AvatarFallback, AvatarGroup, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Checkbox,
  InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea, Label, Progress, Slider, Switch,
  ToggleGroup, ToggleGroupItem, cn, toast,
} from '@nmeowt/kami-ui';
import { ArrowUp, Check, Image, Mic, Music, Pause, SkipBack, SkipForward, Sparkles, TrendingUp, Video } from 'lucide-react';

// All data in these cards is sample data.
const TEAM = [['AN', 'Alex Nguyen', 'alex@kami.test', 'Admin'], ['BL', 'Ben Lee', 'ben@kami.test', 'Editor'], ['CT', 'Chloe Tran', 'chloe@kami.test', 'Viewer']];
const BARS = [38, 52, 44, 66, 58, 74, 62, 88, 70, 96, 84, 100];

function Composer() {
  return (
    <Card className="lg:col-span-7">
      <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="size-4 text-primary" />What do you want to create today?</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-3">
        <InputGroup>
          <InputGroupTextarea aria-label="Description" placeholder="A 30-second product video with a warm tone…" rows={3} />
          <InputGroupAddon align="block-end" className="justify-between">
            <ToggleGroup defaultValue={['video']} size="sm" aria-label="Content type">
              <ToggleGroupItem value="video"><Video />Video</ToggleGroupItem>
              <ToggleGroupItem value="music"><Music />Music</ToggleGroupItem>
              <ToggleGroupItem value="image"><Image />Image</ToggleGroupItem>
            </ToggleGroup>
            <span className="flex gap-1">
              <InputGroupButton size="icon-sm" aria-label="Record audio"><Mic /></InputGroupButton>
              <InputGroupButton size="icon-sm" variant="default" aria-label="Send" onClick={() => toast('This is an example, nothing was generated')}><ArrowUp /></InputGroupButton>
            </span>
          </InputGroupAddon>
        </InputGroup>
        <div className="flex flex-wrap gap-2">
          {['Short film trailer', 'Lo-fi background music', 'Event poster'].map((s) => <Button key={s} variant="outline" size="sm">{s}</Button>)}
        </div>
      </CardContent>
    </Card>
  );
}

function Usage() {
  return (
    <Card className="lg:col-span-5">
      <CardHeader>
        <CardDescription>Generations this month</CardDescription>
        <CardTitle className="flex items-center gap-3 text-3xl font-bold tracking-tight tabular-nums">8,412<Badge variant="secondary"><TrendingUp />+18%</Badge></CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 items-end">
        <div aria-hidden className="flex h-32 w-full items-end gap-1.5">
          {BARS.map((h, i) => <span key={i} className={cn('flex-1 rounded-full', i > 8 ? 'bg-brand' : 'bg-primary-soft')} style={{ height: `${h}%` }} />)}
        </div>
      </CardContent>
    </Card>
  );
}

function Player() {
  return (
    <Card className="lg:col-span-4">
      <CardContent className="flex flex-col gap-4">
        <div aria-hidden className="grid aspect-video place-items-center rounded-xl bg-[linear-gradient(135deg,var(--brand),oklch(from_var(--brand)_0.6_c_calc(h_-_40)))] text-white">
          <Music className="size-10 opacity-90" />
        </div>
        <div><p className="font-semibold">Saigon Afternoon</p><p className="text-muted-foreground">Sample track · 2:48</p></div>
        <Slider defaultValue={[36]} aria-label="Playback position" />
        <div className="flex justify-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Previous track"><SkipBack /></Button>
          <Button size="icon-lg" aria-label="Pause"><Pause /></Button>
          <Button variant="ghost" size="icon" aria-label="Next track"><SkipForward /></Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Plan() {
  return (
    <Card className="ring-2 ring-brand lg:col-span-4">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">Standard plan<Badge>Current</Badge></CardTitle>
        <CardDescription>For small teams making content every day.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        {['1080p video export', 'Unlimited projects', '5 members'].map((f) => <p key={f} className="flex items-center gap-2"><Check className="size-4 text-primary" />{f}</p>)}
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <div className="flex justify-between text-xs text-muted-foreground"><span>Used</span><span className="tabular-nums">12,400 / 20,000</span></div>
          <Progress value={62} aria-label="Storage used" />
        </div>
        <Button className="mt-2">Upgrade</Button>
      </CardContent>
    </Card>
  );
}

function Team() {
  return (
    <Card className="lg:col-span-4">
      <CardHeader><CardTitle>Members</CardTitle><CardDescription>Who has access to this project.</CardDescription></CardHeader>
      <CardContent className="flex flex-col gap-3">
        {TEAM.map(([initials, name, mail, role]) => (
          <div key={mail} className="flex items-center gap-3">
            <Avatar><AvatarFallback>{initials}</AvatarFallback></Avatar>
            <span className="min-w-0 flex-1"><span className="block truncate font-medium">{name}</span><span className="block truncate text-xs text-muted-foreground">{mail}</span></span>
            <Badge variant="outline">{role}</Badge>
          </div>
        ))}
        <div className="mt-1 flex flex-col gap-3 border-t pt-3">
          <Label className="justify-between">Allow invites<Switch defaultChecked /></Label>
          <Label><Checkbox defaultChecked />Email me when someone joins</Label>
          <AvatarGroup>{TEAM.map(([i]) => <Avatar key={i} size="sm"><AvatarFallback>{i}</AvatarFallback></Avatar>)}</AvatarGroup>
        </div>
      </CardContent>
    </Card>
  );
}

/** Sample cards used on the home page and the Themes page. */
export function Showcase() {
  return (
    <div className="grid gap-4 text-left lg:grid-cols-12">
      <Composer />
      <Usage />
      <Player />
      <Plan />
      <Team />
    </div>
  );
}
