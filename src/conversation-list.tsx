"use client"

/* Lịch sử trò chuyện trong Sidebar: ghim, nhóm theo ngày, đổi tên tại chỗ, xóa có xác nhận. */
import { MESSAGES, useMessages, type Messages } from "./i18n.tsx"
import { useState } from "react"
import { MoreHorizontalIcon, PencilIcon, PinIcon, PinOffIcon, Trash2Icon } from "lucide-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./alert-dialog.tsx"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu.tsx"
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, useSidebar } from "./sidebar.tsx"
import { Spinner } from "./spinner.tsx"

export type Conversation = { id: string; title: string; updatedAt: Date | string | number; pinned?: boolean; busy?: boolean }

const DAY = 86_400_000
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

export function groupConversations(items: readonly Conversation[], now = new Date(), t: Messages = MESSAGES.en) {
  const today = startOfDay(now)
  const groups = new Map<string, Conversation[]>([t.pinned, t.today, t.yesterday, t.last7, t.last30, t.older].map((k) => [k, []]))
  for (const item of [...items].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))) {
    const age = Math.round((today - startOfDay(new Date(item.updatedAt))) / DAY)
    const key = item.pinned ? t.pinned : age <= 0 ? t.today : age === 1 ? t.yesterday : age <= 7 ? t.last7 : age <= 30 ? t.last30 : t.older
    groups.get(key)!.push(item)
  }
  return [...groups].filter(([, list]) => list.length)
}

export function ConversationList({
  items, activeId, onSelect, onRename, onDelete, onTogglePin,
}: {
  items: readonly Conversation[]
  activeId?: string
  onSelect: (id: string) => void
  onRename?: (id: string, title: string) => void
  onDelete?: (id: string) => void
  onTogglePin?: (id: string) => void
}) {
  const m = useMessages()
  const [editing, setEditing] = useState<{ id: string; title: string }>()
  const [deleting, setDeleting] = useState<Conversation>()
  const { setOpenMobile } = useSidebar()
  const commit = () => {
    if (editing?.title.trim()) onRename?.(editing.id, editing.title.trim())
    setEditing(undefined)
  }

  return (
    <>
      {groupConversations(items, new Date(), m).map(([label, list]) => (
        <SidebarGroup key={label} className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>{label}</SidebarGroupLabel>
          <SidebarMenu>
            {list.map((c) => (
              <SidebarMenuItem key={c.id}>
                {editing?.id === c.id ? (
                  <input
                    autoFocus
                    aria-label={m.newName}
                    value={editing.title}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => setEditing({ id: c.id, title: e.target.value })}
                    onBlur={commit}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) commit()
                      if (e.key === "Escape") setEditing(undefined)
                    }}
                    className="h-8 w-full rounded-md border border-ring bg-background px-2 text-sm outline-none"
                  />
                ) : (
                  <>
                    <SidebarMenuButton isActive={c.id === activeId} onClick={() => { onSelect(c.id); setOpenMobile(false) }}>
                      {c.busy && <Spinner />}
                      <span className="truncate">{c.title}</span>
                    </SidebarMenuButton>
                    {(onRename || onDelete || onTogglePin) && (
                      <DropdownMenu>
                        <DropdownMenuTrigger render={<SidebarMenuAction showOnHover aria-label={m.optionsFor(c.title)} />}><MoreHorizontalIcon /></DropdownMenuTrigger>
                        <DropdownMenuContent className="w-40" side="bottom" align="start">
                          {onTogglePin && <DropdownMenuItem onClick={() => onTogglePin(c.id)}>{c.pinned ? <PinOffIcon /> : <PinIcon />}{c.pinned ? m.unpin : m.pin}</DropdownMenuItem>}
                          {onRename && <DropdownMenuItem onClick={() => setTimeout(() => setEditing({ id: c.id, title: c.title }), 100)}><PencilIcon />{m.rename}</DropdownMenuItem>}
                          {onDelete && <DropdownMenuItem variant="destructive" onClick={() => setDeleting(c)}><Trash2Icon />{m.delete}</DropdownMenuItem>}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
      <AlertDialog open={Boolean(deleting)} onOpenChange={(open) => !open && setDeleting(undefined)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{m.deleteChatTitle}</AlertDialogTitle>
            <AlertDialogDescription>{m.deleteChatText(deleting?.title ?? "")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{m.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => { if (deleting) onDelete?.(deleting.id); setDeleting(undefined) }}>{m.delete}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
