import type { ReactNode } from "react"
import { CheckIcon } from "lucide-react"
import { Badge } from "./badge.tsx"
import { cn } from "./cn.ts"
import { ShineBorder } from "./motion.tsx"

export function PricingCard({ name, price, period, description, features, action, badge, featured, className }: {
  name: string
  price: string
  period?: string
  description?: string
  features: readonly string[]
  action: ReactNode
  badge?: string
  featured?: boolean
  className?: string
}) {
  return (
    <div className={cn("relative flex w-full flex-col gap-4 rounded-3xl border bg-card p-6 text-left", featured && "border-brand/50 shadow-xl shadow-brand/10", className)}>
      {featured && <ShineBorder />}
      <div className="flex items-center justify-between gap-2"><h3 className="text-lg font-semibold">{name}</h3>{badge && <Badge>{badge}</Badge>}</div>
      <p><span className="text-4xl font-bold tracking-tight">{price}</span>{period && <span className="text-muted-foreground"> {period}</span>}</p>
      {description && <p className="text-muted-foreground">{description}</p>}
      <ul className="flex flex-1 flex-col gap-2">
        {features.map((f) => <li key={f} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>)}
      </ul>
      <div className="flex flex-col *:w-full">{action}</div>
    </div>
  )
}
