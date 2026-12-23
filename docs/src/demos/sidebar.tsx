import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from '@nmeowt/kami-ui';
import { Home, Users } from 'lucide-react';

export default function Demo() {
  return (
    <SidebarProvider className="min-h-0">
      <Sidebar collapsible="none" className="rounded-2xl border">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem><SidebarMenuButton isActive><Home />Overview</SidebarMenuButton></SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuButton><Users />Users</SidebarMenuButton></SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
