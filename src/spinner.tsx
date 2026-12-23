"use client"

import { useMessages } from "./i18n.tsx"
import { cn } from "./cn.ts"
import { Loader2Icon } from "lucide-react"


function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const m = useMessages()
  return (
    <Loader2Icon data-slot="spinner"
      role="status"
      aria-label={m.loading}
      className={cn("size-4 animate-spin", className)}
      {...props} />
  )
}

export { Spinner }
