"use client"

import type { ReactNode } from "react"
import { LocaleContext, type Locale } from "./i18n.tsx"
import { Toaster } from "./sonner.tsx"
import { TooltipProvider } from "./tooltip.tsx"

/** Outermost wrapper of every Kami app. */
export function KamiProvider({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  return (
    <LocaleContext value={locale}>
      <TooltipProvider delay={200}>
        {children}
        <Toaster position="bottom-center" />
      </TooltipProvider>
    </LocaleContext>
  )
}
