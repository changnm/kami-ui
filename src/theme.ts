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

/** Per-app or per-user look. Every field is optional; a missing one keeps what the CSS says. */
export interface KamiTheme {
  /** Any CSS color. Primary, ring, chart and sidebar colors follow it. */
  brand?: string
  /** Text on primary surfaces. Derived from `brand` when left out. */
  primaryForeground?: string
  /** CSS gradient for primary buttons. */
  gradient?: string
  /** Corner radius of cards and panels, e.g. "0.5rem". */
  radius?: string
  /** Corner radius of buttons, inputs and tabs. Pills by default. */
  controlRadius?: string
  /** CSS font-family list. */
  font?: string
  /** Percent of the brand color mixed into backgrounds and borders, e.g. 6. */
  tint?: number
}

/** Writes a theme onto an element (the page by default) and returns a function that undoes it. */
export function applyTheme(theme: KamiTheme, target: HTMLElement = document.documentElement) {
  const values: [string, string | undefined][] = [
    ["--brand", theme.brand],
    ["--primary-foreground", theme.primaryForeground],
    ["--primary-image", theme.gradient],
    ["--primary-hover-filter", theme.gradient && "brightness(1.1)"],
    ["--radius", theme.radius],
    ["--control-radius", theme.controlRadius],
    ["--kami-font", theme.font],
    ["--tint-strength", theme.tint ? `${theme.tint}%` : undefined],
  ]
  const set = values.filter((v): v is [string, string] => Boolean(v[1]))
  const before = set.map(([name]) => [name, target.style.getPropertyValue(name)] as const)
  set.forEach(([name, value]) => target.style.setProperty(name, value))
  const hadTint = target.hasAttribute("data-tint")
  if (theme.tint) target.setAttribute("data-tint", "")
  return () => {
    before.forEach(([name, value]) => (value ? target.style.setProperty(name, value) : target.style.removeProperty(name)))
    if (theme.tint && !hadTint) target.removeAttribute("data-tint")
  }
}
