"use client"

import { useMessages } from "./i18n.tsx"
import { useId } from "react"
import { OTPField as Base } from "@base-ui/react/otp-field"
import { cn } from "./cn.ts"

/** Ô nhập mã xác nhận. Dán cả mã vào ô đầu cũng được. */
export function OtpField({ length = 6, label: labelProp, id: idProp, className, ...props }: Omit<Base.Root.Props, "length" | "className" | "children"> & { length?: number; label?: string; className?: string }) {
  const m = useMessages()
  const label = labelProp ?? m.otpLabel
  const generated = useId()
  const id = idProp ?? generated
  return (
    <Base.Root id={id} length={length} className={cn("flex gap-2", className)} {...props}>
      {/* Base UI đặt tên ô đầu bằng <label>, các ô sau bằng aria-label. */}
      <label htmlFor={id} className="sr-only">{label}</label>
      {Array.from({ length }, (_, i) => (
        <Base.Input key={i} aria-label={m.digit(i + 1)} className="size-11 rounded-2xl border border-input bg-background text-center text-lg font-semibold outline-none focus:border-ring focus:ring-3 focus:ring-ring/40 data-invalid:border-destructive" />
      ))}
    </Base.Root>
  )
}
