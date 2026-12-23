"use client"

import { useMessages } from "./i18n.tsx"
import { Component, type ReactNode } from "react"
import { TriangleAlertIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"

export function ErrorState({ title, description, onRetry, className }: { title?: string; description?: string; onRetry?: () => void; className?: string }) {
  const m = useMessages()
  return (
    <div role="alert" className={cn("flex w-full flex-col items-center gap-3 px-6 py-10 text-center", className)}>
      <span className="grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive"><TriangleAlertIcon className="size-6" /></span>
      <p className="text-lg font-semibold">{title ?? m.errorTitle}</p>
      <p className="max-w-sm text-muted-foreground">{description ?? m.errorDescription}</p>
      {onRetry && <Button variant="outline" onClick={onRetry}>{m.retry}</Button>}
    </div>
  )
}

/** Bọc một vùng của app; vùng đó lỗi thì hiện ErrorState thay vì trắng cả trang. */
export class ErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return this.props.fallback ?? <ErrorState onRetry={() => this.setState({ failed: false })} />
  }
}
