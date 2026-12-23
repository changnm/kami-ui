import {
  Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@nmeowt/kami-ui';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@nmeowt/kami-ui/chart';
import { CreditCard, Home, Users } from 'lucide-react';
import { useState } from 'react';
import { Bar, BarChart, XAxis } from 'recharts';

// Sample data.
const USAGE = [{ month: 'Jul', value: 120 }, { month: 'Aug', value: 210 }, { month: 'Sep', value: 180 }, { month: 'Oct', value: 260 }, { month: 'Nov', value: 305 }, { month: 'Dec', value: 340 }];
const STATS = [['Users', '1,280'], ['Generations', '8,412'], ['Paid plans', '214']];
const ROWS = [['Alex Nguyen', 'Standard', 'Active'], ['Ben Lee', 'Basic', 'Active'], ['Chloe Tran', 'Trial', 'Suspended']];
const NAV = [['Overview', Home], ['Users', Users], ['Billing', CreditCard]] as const;

export default function Dashboard() {
  const [active, setActive] = useState<string>(NAV[0][0]);
  return (
    <SidebarProvider className="min-h-0">
      <Sidebar collapsible="none" className="hidden h-auto border-r md:flex">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarMenu>
              {NAV.map(([label, Icon]) => (
                <SidebarMenuItem key={label}><SidebarMenuButton isActive={label === active} onClick={() => setActive(label)}><Icon />{label}</SidebarMenuButton></SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-4">
        {/* No room for a sidebar on narrow screens: use a row of buttons instead. */}
        <nav aria-label="Admin" className="flex flex-wrap gap-1 md:hidden">
          {NAV.map(([label, Icon]) => (
            <Button key={label} size="sm" variant={label === active ? 'secondary' : 'ghost'} aria-current={label === active ? 'page' : undefined} onClick={() => setActive(label)}><Icon />{label}</Button>
          ))}
        </nav>
        <div className="grid gap-4 sm:grid-cols-3">
          {STATS.map(([label, value]) => (
            <Card key={label}><CardHeader><CardDescription>{label}</CardDescription><CardTitle className="text-2xl">{value}</CardTitle></CardHeader></Card>
          ))}
        </div>
        <Card>
          <CardHeader><CardTitle>Monthly usage</CardTitle></CardHeader>
          <CardContent>
            <ChartContainer config={{ value: { label: 'Usage', color: 'var(--chart-3)' } }} className="h-48 w-full">
              <BarChart data={USAGE}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Plan</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {ROWS.map(([name, plan, status]) => (
                  <TableRow key={name}><TableCell>{name}</TableCell><TableCell>{plan}</TableCell><TableCell><Badge variant={status === 'Active' ? 'secondary' : 'destructive'}>{status}</Badge></TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </SidebarProvider>
  );
}
