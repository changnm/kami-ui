import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@nmeowt/kami-ui';

// A drawn portrait, so the demo needs no image file. Use your user's photo URL.
const portrait = (bg: string, fg: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${bg}"/><circle cx="20" cy="16" r="7" fill="${fg}"/><path d="M6 40c1-10 7-15 14-15s13 5 14 15z" fill="${fg}"/></svg>`)}`;

const team = [
  { name: 'Minh Tran', initials: 'MT', src: portrait('#fbe3d6', '#c2491d') },
  { name: 'An Le', initials: 'AL', src: portrait('#dbe7f6', '#2f5d99') },
  { name: 'Ha Pham', initials: 'HP', src: portrait('#dcefe2', '#2f7a4d') },
];

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarImage src={team[0].src} alt={team[0].name} />
          <AvatarFallback>{team[0].initials}</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <div>
          <p className="font-medium">Minh Tran</p>
          <p className="text-xs text-muted-foreground">Standard plan · 1,240 points</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
        <Avatar><AvatarFallback>MD</AvatarFallback></Avatar>
        <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
      </div>

      <AvatarGroup>
        {team.map((person) => (
          <Avatar key={person.name}>
            <AvatarImage src={person.src} alt={person.name} />
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+5</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
