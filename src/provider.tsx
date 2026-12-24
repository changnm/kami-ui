"use client"

import { useEffect, useLayoutEffect, type ReactNode } from "react"
import { LocaleContext, type Locale } from "./i18n.tsx"
import { Toaster } from "./sonner.tsx"
import { applyTheme, type KamiTheme } from "./theme.ts"
import { TooltipProvider } from "./tooltip.tsx"

// useLayoutEffect cảnh báo khi render phía server.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

/** Outermost wrapper of every Kami app. */
export function KamiProvider({ children, locale = "en", theme }: { children: ReactNode; locale?: Locale; theme?: KamiTheme }) {
  const key = theme ? JSON.stringify(theme) : ""
  useBrowserLayoutEffect(() => (key ? applyTheme(JSON.parse(key) as KamiTheme) : undefined), [key])

  return (
    <LocaleContext value={locale}>
      <TooltipProvider delay={200}>
        {children}
        <Toaster position="bottom-center" />
      </TooltipProvider>
    </LocaleContext>
  )
}
