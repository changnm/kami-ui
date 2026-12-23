"use client"

import { useSyncExternalStore } from "react"

export type Theme = "light" | "dark"
const listeners = new Set<() => void>()
const read = (): Theme => {
  const root = document.documentElement
  return root.dataset.theme === "dark" || root.classList.contains("dark") ? "dark" : "light"
}

export function setTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.classList.toggle("dark", theme === "dark")
  try { localStorage.setItem("kami-theme", theme) } catch { /* trình duyệt chặn storage */ }
  listeners.forEach((l) => l())
}

export function useTheme() {
  const theme = useSyncExternalStore(
    (l) => { listeners.add(l); return () => { listeners.delete(l) } },
    read,
    (): Theme => "light", // render phía server (Next.js)
  )
  return [theme, setTheme] as const
}
