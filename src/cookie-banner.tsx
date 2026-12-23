"use client"

import { useMessages } from "./i18n.tsx"
import { useEffect, useState, type ReactNode } from "react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"

const KEY = "kami-cookie-consent"

/** Hỏi đồng ý cookie một lần. `inline` để đặt trong trang thay vì dính đáy màn hình. */
export function CookieBanner({ children, onChoice, inline, className }: { children?: ReactNode; onChoice?: (accepted: boolean) => void; inline?: boolean; className?: string }) {
  const m = useMessages()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    try { setVisible(inline || !localStorage.getItem(KEY)) } catch { setVisible(true) }
  }, [inline])
  const choose = (accepted: boolean) => {
    if (!inline) try { localStorage.setItem(KEY, accepted ? "all" : "essential") } catch { /* storage bị chặn */ }
    setVisible(false)
    onChoice?.(accepted)
  }
  if (!visible) return null
  return (
    <div role="region" aria-label="Cookie" className={cn("flex w-full max-w-2xl flex-col gap-3 rounded-3xl border bg-popover p-4 shadow-xl sm:flex-row sm:items-center", !inline && "fixed inset-x-4 bottom-4 z-50 mx-auto w-auto", className)}>
      <p className="flex-1">{children ?? m.cookieText}</p>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => choose(false)}>{m.cookieEssential}</Button>
        <Button onClick={() => choose(true)}>{m.cookieAccept}</Button>
      </div>
    </div>
  )
}
