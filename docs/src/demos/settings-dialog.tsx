import { Button, SettingsDialog, SettingsGroup, SettingsTitle, Switch } from '@nmeowt/kami-ui';
import { ShieldCheck, UserRound } from 'lucide-react';
import { useState } from 'react';

const items = [
  { id: 'profile', label: 'Profile', icon: <UserRound /> },
  { id: 'security', label: 'Security', icon: <ShieldCheck /> },
];

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState('profile');
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Open settings</Button>
      <SettingsDialog open={open} onOpenChange={setOpen} title="Account" items={items} value={section} onValueChange={setSection}>
        <SettingsTitle>{section === 'profile' ? 'Profile' : 'Security'}</SettingsTitle>
        <SettingsGroup title="Notifications" description="Choose what we tell you about.">
          <label className="flex items-center justify-between gap-4">
            Product updates <Switch defaultChecked />
          </label>
        </SettingsGroup>
      </SettingsDialog>
    </>
  );
}
