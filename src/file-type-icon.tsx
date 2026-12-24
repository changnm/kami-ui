import { cn } from "./cn.ts"

// [màu, đuôi file]: cùng một loại thì cùng màu.
const TYPES: [color: string, extensions: RegExp][] = [
  ["#e5484d", /^pdf$/],
  ["#3b7ded", /^(docx?|rtf|odt)$/],
  ["#17915f", /^(xlsx?|csv|tsv|ods)$/],
  ["#e8682c", /^(pptx?|odp|key)$/],
  ["#0894b3", /^(png|jpe?g|gif|webp|avif|svg|bmp|ico|heic)$/],
  ["#8b46e0", /^(mp3|wav|ogg|m4a|aac|flac|aiff)$/],
  ["#d6409f", /^(mp4|webm|mov|m4v|ogv|avi|wmv|flv|mpe?g)$/],
  ["#a87200", /^(zip|rar|7z|tar|gz)$/],
  ["#5b5bd6", /^(js|jsx|ts|tsx|json|css|scss|html?|xml|py|rb|go|rs|java|kt|swift|c|h|cpp|cs|php|sh|sql|ya?ml|toml)$/],
  ["#5f6b7a", /^(txt|md|log|srt|vtt)$/],
]

/** Biểu tượng file theo đuôi tên: tờ giấy gấp góc, màu theo loại, ghi đuôi file. */
export function FileTypeIcon({ name, className }: {
  /** File name; its extension picks the color and the label. */
  name: string
  className?: string
}) {
  const extension = /\.([a-z0-9]+)$/i.exec(name.split(/[?#]/)[0]!)?.[1]!.toLowerCase() ?? ""
  const color = TYPES.find(([, pattern]) => pattern.test(extension))?.[0] ?? "#8b95a1"
  const label = extension.slice(0, 4).toUpperCase()
  return (
    <svg data-slot="file-type-icon" viewBox="0 0 40 40" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <path fill={color} d="M9 0h15l13 13v21a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6Z" />
      <path fill="#fff" fillOpacity=".45" d="M24 0l13 13h-8a5 5 0 0 1-5-5Z" />
      {label && <text x="20" y="30" textAnchor="middle" fill="#fff" fontSize={label.length > 3 ? 10 : 12} fontWeight="700">{label}</text>}
    </svg>
  )
}
