import { DropdownMenuItem, UserMenu, toast } from '@kami/ui';

export default function Demo() {
  return (
    <UserMenu name="Alex Nguyen" email="alex@kami.test" onSignOut={() => toast('Signed out (demo)')}>
      <DropdownMenuItem>My plan</DropdownMenuItem>
    </UserMenu>
  );
}
