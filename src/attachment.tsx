"use client"

import { useState, type ReactNode } from "react"
import { XIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { FileTypeIcon } from "./file-type-icon.tsx"
import { FilePreview, fileKind, useFileUrl, type PreviewSource } from "./file-preview.tsx"
import { formatBytes } from "./file-upload.tsx"
import { useMessages } from "./i18n.tsx"
import { Spinner } from "./spinner.tsx"

/** A file in a composer or a message. Give `file` or `url` to show a thumbnail and a preview. */
export type Attachment = PreviewSource & { size?: number; uploading?: boolean }

/**
 * Một file đính kèm, bấm để xem. `chip` cho ô soạn tin: ảnh thu nhỏ hoặc icon, tên và dung lượng.
 * `message` cho tin đã gửi: ảnh là ô vuông không chữ, file khác chỉ có icon và tên.
 */
export function AttachmentCard({ attachment, variant = "chip", onRemove, renderPreview, className }: {
  attachment: Attachment
  variant?: "chip" | "message"
  onRemove?: () => void
  renderPreview?: (source: PreviewSource) => ReactNode
  className?: string
}) {
  const m = useMessages()
  const { name, file, url, uploading } = attachment
  const size = attachment.size ?? file?.size
  const kind = fileKind(attachment)
  const [open, setOpen] = useState(false)
  const [broken, setBroken] = useState(false)
  const src = useFileUrl(kind === "image" ? attachment : undefined)
  const image = src && !broken ? src : undefined
  const canOpen = !uploading && Boolean(file || url)
  const tile = variant === "message" && image !== undefined

  return (
    <div data-slot="attachment" data-variant={variant} className={cn("group/attachment relative shrink-0", tile ? "size-28" : "max-w-56", className)}>
      <button
        type="button"
        title={name}
        aria-label={canOpen ? m.previewFile(name) : name}
        disabled={!canOpen}
        onClick={() => setOpen(true)}
        className={cn("focus-ring flex size-full items-center overflow-hidden rounded-2xl text-left", tile ? "enabled:hover:opacity-90" : "h-14 gap-2 border bg-popover p-1.5 pr-3 enabled:hover:border-foreground/30")}
      >
        <span className={cn("relative grid shrink-0 place-items-center overflow-hidden", tile ? "size-full" : "size-10 rounded-sm", image && "bg-muted")}>
          {image ? <img src={image} alt="" onError={() => setBroken(true)} className="size-full object-cover" /> : <FileTypeIcon name={name} className="size-10" />}
          {uploading && <span className="absolute inset-0 grid place-items-center bg-background/70"><Spinner className="size-4" aria-label={m.uploading(name)} /></span>}
        </span>
        {!tile && (
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-medium">{name}</span>
            {variant === "chip" && size !== undefined && <span className="truncate text-[0.6875rem] text-muted-foreground">{formatBytes(size, m.tag)}</span>}
          </span>
        )}
      </button>
      {onRemove && (
        <Button variant="outline" size="icon-xs" aria-label={m.remove(name)} onClick={onRemove} className="absolute -top-1.5 -right-1.5 bg-popover [&_svg]:size-3">
          <XIcon />
        </Button>
      )}
      {canOpen && <FilePreview source={attachment} open={open} onOpenChange={setOpen} renderPreview={renderPreview} />}
    </div>
  )
}
