"use client"

/* Editor văn bản trên Tiptap, giá trị vào ra là HTML. */
import { useEffect, useState, type ReactNode } from "react"
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { Placeholder } from "@tiptap/extensions"
import { BoldIcon, CodeIcon, Heading2Icon, Heading3Icon, ItalicIcon, LinkIcon, ListIcon, ListOrderedIcon, QuoteIcon, RedoIcon, SquareCodeIcon, StrikethroughIcon, UnderlineIcon, UndoIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { useMessages } from "./i18n.tsx"
import { Input } from "./input.tsx"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "./toolbar.tsx"

const CONTENT = "min-h-32 px-4 py-3 text-sm leading-relaxed break-words outline-none [&>*+*]:mt-3 [&_a]:text-primary [&_a]:underline [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground [&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-muted [&_pre]:p-3 [&_pre_code]:p-0 [&_hr]:border-border [&_p.is-editor-empty:first-child]:before:pointer-events-none [&_p.is-editor-empty:first-child]:before:float-left [&_p.is-editor-empty:first-child]:before:h-0 [&_p.is-editor-empty:first-child]:before:text-muted-foreground [&_p.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]"

const html = (editor: Editor) => (editor.isEmpty ? "" : editor.getHTML())

export function RichTextEditor({
  value, defaultValue, onValueChange, placeholder, disabled, toolbar = true, className, "aria-label": ariaLabel,
}: {
  /** Nội dung HTML; chuỗi rỗng là chưa có gì. */
  value?: string
  defaultValue?: string
  onValueChange?: (html: string) => void
  placeholder?: string
  disabled?: boolean
  /** `false` để ẩn thanh công cụ, phím tắt vẫn dùng được. */
  toolbar?: boolean
  /** Cao tối đa 24rem rồi cuộn bên trong; đổi bằng `max-h-*`. */
  className?: string
  "aria-label"?: string
}) {
  const m = useMessages()
  const editor = useEditor({
    immediatelyRender: false,
    editable: !disabled,
    content: value ?? defaultValue ?? "",
    extensions: [
      // trailingNode tự thêm một đoạn trống ở cuối ngay lần bấm đầu, làm khung cao lên và lọt vào HTML.
      StarterKit.configure({ trailingNode: false, link: { openOnClick: false, defaultProtocol: "https" } }),
      Placeholder.configure({ placeholder: () => placeholder ?? "" }),
    ],
    editorProps: { attributes: { class: CONTENT, role: "textbox", "aria-multiline": "true", "aria-label": ariaLabel ?? placeholder ?? m.editorLabel } },
    onUpdate: ({ editor }) => onValueChange?.(html(editor)),
  })

  useEffect(() => {
    if (editor && value !== undefined && value !== html(editor)) editor.commands.setContent(value, { emitUpdate: false })
  }, [editor, value])
  useEffect(() => { editor?.setEditable(!disabled, false) }, [editor, disabled])

  return (
    <div data-disabled={disabled || undefined} className={cn("flex max-h-96 min-w-0 flex-col overflow-hidden rounded-2xl border bg-card focus-within:border-ring data-disabled:opacity-60", className)}>
      {toolbar && editor && <EditorToolbar editor={editor} disabled={disabled} />}
      <EditorContent editor={editor} className="min-h-0 flex-1 overflow-y-auto" />
    </div>
  )
}

function EditorToolbar({ editor, disabled }: { editor: Editor; disabled?: boolean }) {
  const m = useMessages()
  const [link, setLink] = useState<string>()
  const on = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive("bold"), italic: editor.isActive("italic"), underline: editor.isActive("underline"),
      strike: editor.isActive("strike"), code: editor.isActive("code"), h2: editor.isActive("heading", { level: 2 }),
      h3: editor.isActive("heading", { level: 3 }), bulletList: editor.isActive("bulletList"), orderedList: editor.isActive("orderedList"),
      blockquote: editor.isActive("blockquote"), codeBlock: editor.isActive("codeBlock"), link: editor.isActive("link"),
      undo: editor.can().undo(), redo: editor.can().redo(),
    }),
  })
  const run = () => editor.chain().focus()
  const item = (label: string, icon: ReactNode, onClick: () => void, pressed?: boolean, off?: boolean) => (
    <ToolbarButton label={label} icon={icon} aria-pressed={pressed} disabled={disabled || off} onClick={onClick} />
  )
  const applyLink = (url: string) => {
    const chain = run().extendMarkRange("link")
    if (!url) chain.unsetLink().run()
    else {
      const href = /^([a-z][a-z\d+.-]*:|[/#])/i.test(url) ? url : `https://${url}`
      // Không bôi đen gì thì chèn luôn địa chỉ làm chữ.
      if (editor.state.selection.empty && !on.link) chain.insertContent({ type: "text", text: url, marks: [{ type: "link", attrs: { href } }] }).run()
      else chain.setLink({ href }).run()
    }
    // Trả con trỏ về editor ngay, trước khi ô nhập bị gỡ.
    editor.view.focus()
    setLink(undefined)
  }

  return (
    <div className="border-b">
      <Toolbar ariaLabel={m.editorToolbar} className="flex-wrap p-1 [&_[aria-pressed=true]]:bg-muted">
        {item(m.bold, <BoldIcon />, () => run().toggleBold().run(), on.bold)}
        {item(m.italic, <ItalicIcon />, () => run().toggleItalic().run(), on.italic)}
        {item(m.underline, <UnderlineIcon />, () => run().toggleUnderline().run(), on.underline)}
        {item(m.strikethrough, <StrikethroughIcon />, () => run().toggleStrike().run(), on.strike)}
        {item(m.inlineCode, <CodeIcon />, () => run().toggleCode().run(), on.code)}
        {item(m.link, <LinkIcon />, () => setLink(link === undefined ? (editor.getAttributes("link").href ?? "") : undefined), on.link)}
        <ToolbarSeparator />
        {item(m.heading(2), <Heading2Icon />, () => run().toggleHeading({ level: 2 }).run(), on.h2)}
        {item(m.heading(3), <Heading3Icon />, () => run().toggleHeading({ level: 3 }).run(), on.h3)}
        {item(m.bulletList, <ListIcon />, () => run().toggleBulletList().run(), on.bulletList)}
        {item(m.orderedList, <ListOrderedIcon />, () => run().toggleOrderedList().run(), on.orderedList)}
        {item(m.quote, <QuoteIcon />, () => run().toggleBlockquote().run(), on.blockquote)}
        {item(m.codeBlock, <SquareCodeIcon />, () => run().toggleCodeBlock().run(), on.codeBlock)}
        <ToolbarSeparator />
        {item(m.undo, <UndoIcon />, () => run().undo().run(), undefined, !on.undo)}
        {item(m.redo, <RedoIcon />, () => run().redo().run(), undefined, !on.redo)}
      </Toolbar>
      {link !== undefined && !disabled && (
        <form className="flex gap-2 border-t p-2" onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); applyLink(link.trim()) }}>
          <Input autoFocus aria-label={m.linkUrl} placeholder="https://" value={link} onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); setLink(undefined); editor.view.focus() } }} className="h-8 min-w-0 flex-1" />
          <Button type="submit" size="sm">{m.applyLink}</Button>
        </form>
      )}
    </div>
  )
}
