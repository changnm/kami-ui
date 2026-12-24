"use client"

import { XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { useMessages } from "./i18n.tsx"

const MIN_GAP_MS = 30 * 1000

/** Reads `{ "id": "..." }` from /version.json; `null` when it cannot. */
const readVersionFile = async () => {
  try {
    const response = await fetch(`/version.json?t=${Date.now()}`, { cache: "no-store" })
    const body = response.ok ? ((await response.json()) as { id?: unknown }) : null
    return typeof body?.id === "string" ? body.id : null
  } catch {
    return null
  }
}

/**
 * "A new version is available". Compares the build the page runs with the one the server has, on load,
 * on an interval and when the tab comes back. It never reloads on its own: typing could be lost.
 */
export function UpdatePrompt({
  buildId,
  check = readVersionFile,
  interval = 5 * 60 * 1000,
  className,
}: {
  /** Id of the running build. Leave out in development to turn the check off. */
  buildId?: string
  /** Returns the id of the published build. */
  check?: () => Promise<string | null>
  interval?: number
  className?: string
}) {
  const m = useMessages()
  const [newer, setNewer] = useState<string | null>(null)
  const [closed, setClosed] = useState<string | null>(null)
  const checkRef = useRef(check)
  useEffect(() => { checkRef.current = check })

  useEffect(() => {
    if (!buildId) return
    let last = 0
    const run = async () => {
      last = Date.now()
      const id = await checkRef.current()
      if (id !== null) setNewer(id === buildId ? null : id)
    }
    const onReturn = () => {
      if (document.visibilityState === "visible" && Date.now() - last >= MIN_GAP_MS) void run()
    }
    void run()
    const timer = setInterval(() => void run(), interval)
    document.addEventListener("visibilitychange", onReturn)
    window.addEventListener("online", onReturn)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", onReturn)
      window.removeEventListener("online", onReturn)
    }
  }, [buildId, interval])

  if (newer === null || closed === newer) return null
  return (
    <div role="status" data-slot="update-prompt" className={cn("fixed inset-x-4 top-20 z-60 flex items-center gap-3 rounded-2xl border bg-popover p-4 text-popover-foreground md:left-auto md:max-w-md", className)}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{m.updateTitle}</p>
        <p className="text-sm text-muted-foreground">{m.updateText}</p>
      </div>
      <Button size="sm" onClick={() => location.reload()}>{m.updateReload}</Button>
      <Button variant="ghost" size="icon-sm" aria-label={m.close} onClick={() => setClosed(newer)}><XIcon /></Button>
    </div>
  )
}
