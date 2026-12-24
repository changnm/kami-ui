"use client"

import { useState, type ComponentProps } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { CodeBlock } from "./code-block.tsx"
import { cn } from "./cn.ts"
import { useMessages } from "./i18n.tsx"
import { ImagePreview } from "./image-preview.tsx"

/** Ảnh trong câu trả lời: hiện vừa khung, bấm để xem lớn. Ảnh bọc trong link thì để link chạy. */
function MarkdownImage({ src, alt }: ComponentProps<"img">) {
  const m = useMessages()
  const [open, setOpen] = useState(false)
  const url = typeof src === "string" ? src : ""
  if (!url) return null
  return (
    <>
      <button type="button" aria-label={m.previewFile(alt || url.split("/").pop()!)} onClick={(e) => { if (!e.currentTarget.closest("a")) setOpen(true) }} className="focus-ring inline-block max-w-full overflow-hidden rounded-2xl border align-top">
        <img src={url} alt={alt ?? ""} className="max-h-80 max-w-full" />
      </button>
      <ImagePreview images={[{ url, name: alt || undefined }]} open={open} onOpenChange={setOpen} />
    </>
  )
}

/** Hiển thị câu trả lời dạng markdown. HTML thô trong nội dung không được render. */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("min-w-0 leading-relaxed break-words [&>*+*]:mt-3 [&_a]:text-primary [&_a]:underline [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => {
            const text = String(children).replace(/\n$/, "")
            const language = /language-(\w+)/.exec(className ?? "")?.[1]
            return language || text.includes("\n")
              ? <CodeBlock code={text} language={language} />
              : <code className="rounded-md bg-muted px-1.5 py-0.5 text-[0.9em]">{children}</code>
          },
          img: ({ src, alt }) => <MarkdownImage src={src} alt={alt} />,
          a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>,
          table: ({ children }) => <div className="overflow-x-auto rounded-xl border"><table className="w-full text-left [&_td]:border-t [&_td]:px-3 [&_td]:py-2 [&_th]:bg-muted [&_th]:px-3 [&_th]:py-2">{children}</table></div>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
