import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from '@nmeowt/kami-ui';
import { House, LayoutTemplate, Presentation, Settings } from 'lucide-react';
import { useState } from 'react';

const ITEMS = [
  { label: 'Home', icon: House },
  { label: 'My presentations', icon: Presentation, count: 24 },
  { label: 'Templates', icon: LayoutTemplate },
  { label: 'Settings', icon: Settings },
];

export default function Demo() {
  const [active, setActive] = useState('My presentations');
  return (
    <SidebarProvider className="min-h-0 justify-center">
      <Sidebar collapsible="none" className="rounded-2xl border">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Kami Slide</SidebarGroupLabel>
            <SidebarMenu>
              {ITEMS.map(({ label, icon: Icon, count }) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton isActive={active === label} onClick={() => setActive(label)}><Icon />{label}</SidebarMenuButton>
                  {count && <SidebarMenuBadge>{count}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
