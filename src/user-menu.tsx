"use client"

import { useMessages } from "./i18n.tsx"
import type { ReactNode } from "react"
import { LogOutIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./avatar.tsx"
import { cn } from "./cn.ts"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./dropdown-menu.tsx"
import { useTheme } from "./theme.ts"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group.tsx"

/** Đổi giao diện sáng, tối hoặc theo máy. */
export function ThemeSelector({ className }: { className?: string }) {
  const m = useMessages()
  const [theme, setTheme] = useTheme()
  const pick = (value: string) => {
    if (value === "system") {
      setTheme(matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      try { localStorage.removeItem("kami-theme") } catch { /* storage bị chặn */ }
    } else setTheme(value as "light" | "dark")
  }
  return (
    <ToggleGroup aria-label={m.appearance} size="sm" value={[theme]} onValueChange={(v) => v[0] && pick(v[0] as string)} className={className}>
      <ToggleGroupItem value="light" aria-label={m.light}><SunIcon /></ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label={m.dark}><MoonIcon /></ToggleGroupItem>
      <ToggleGroupItem value="system" aria-label={m.system}><MonitorIcon /></ToggleGroupItem>
    </ToggleGroup>
  )
}

/** Menu tài khoản ở góc app: tên, email, mục riêng của app, giao diện, đăng xuất. */
export function UserMenu({ name, email, avatar, children, onSignOut, className }: { name: string; email?: string; avatar?: string; children?: ReactNode; onSignOut?: () => void; className?: string }) {
  const m = useMessages()
  const initials = name.trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={m.accountOf(name)} className={cn("focus-ring rounded-full", className)}>
        <Avatar>{avatar && <AvatarImage src={avatar} alt="" />}<AvatarFallback>{initials}</AvatarFallback></Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel><span className="block font-semibold text-foreground">{name}</span>{email && <span className="block truncate">{email}</span>}</DropdownMenuLabel>
          {children}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <div className="flex items-center justify-between gap-2 px-3 py-1"><span>{m.appearance}</span><ThemeSelector /></div>
        {onSignOut && (<><DropdownMenuSeparator /><DropdownMenuItem onClick={onSignOut}><LogOutIcon />{m.signOut}</DropdownMenuItem></>)}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
