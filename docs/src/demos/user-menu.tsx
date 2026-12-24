import { DropdownMenuItem, UserMenu, toast } from '@nmeowt/kami-ui';
import { Coins, Settings } from 'lucide-react';

export default function Demo() {
  return (
    <UserMenu name="Minh Tran" email="minh.tran@company.vn" onSignOut={() => toast('Signed out (demo)')}>
      <DropdownMenuItem><Coins />1,240 points</DropdownMenuItem>
      <DropdownMenuItem><Settings />Account settings</DropdownMenuItem>
    </UserMenu>
  );
}
