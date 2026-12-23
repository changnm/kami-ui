"use client"

import { useMessages } from "./i18n.tsx"
import { useState } from "react"
import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./dialog.tsx"
import { Textarea } from "./textarea.tsx"

/** Nút thích / không thích cho câu trả lời. Không thích thì hỏi thêm lý do. */
export function Feedback({ onSubmit }: { onSubmit: (value: { rating: "up" | "down"; reasons: string[]; comment: string }) => void }) {
  const m = useMessages()
  const [rating, setRating] = useState<"up" | "down">()
  const [open, setOpen] = useState(false)
  const [reasons, setReasons] = useState<string[]>([])
  const [comment, setComment] = useState("")
  return (
    <div className="flex gap-0.5">
      <Button variant="ghost" size="icon-sm" aria-label={m.goodAnswer} aria-pressed={rating === "up"} className={cn(rating === "up" && "text-primary")} onClick={() => { setRating("up"); onSubmit({ rating: "up", reasons: [], comment: "" }) }}><ThumbsUpIcon /></Button>
      <Button variant="ghost" size="icon-sm" aria-label={m.badAnswer} aria-pressed={rating === "down"} className={cn(rating === "down" && "text-primary")} onClick={() => setOpen(true)}><ThumbsDownIcon /></Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{m.feedbackTitle}</DialogTitle><DialogDescription>{m.feedbackText}</DialogDescription></DialogHeader>
          <div className="flex flex-wrap gap-2">
            {m.feedbackReasons.map((r) => {
              const on = reasons.includes(r)
              return <Button key={r} size="sm" variant={on ? "default" : "outline"} aria-pressed={on} onClick={() => setReasons(on ? reasons.filter((x) => x !== r) : [...reasons, r])}>{r}</Button>
            })}
          </div>
          <Textarea aria-label={m.feedbackNote} placeholder={m.feedbackNotePlaceholder} value={comment} onChange={(e) => setComment(e.target.value)} />
          <DialogFooter><Button onClick={() => { setRating("down"); setOpen(false); onSubmit({ rating: "down", reasons, comment: comment.trim() }) }}>{m.feedbackSend}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
