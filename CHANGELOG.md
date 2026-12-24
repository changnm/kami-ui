# Changelog

## 0.5.0

- `CollapsibleContent` animates its height when opening and closing; its `className` now applies to an inner wrapper.
- New `Sortable`, `SortableItem` and `SortableHandle`: drag and drop reordering with mouse, touch and keyboard, built on dnd-kit.
- `SlideRail` and `OutlineEditor` use `Sortable`: items move out of the way while dragging, and dragging works on touch screens. `useDragReorder` is removed; use `Sortable` (`moveItem` is still exported from the package root).
- New `RichTextEditor` (`@nmeowt/kami-ui/rich-text-editor`): headings, lists, quote, code, links, undo and redo; the value is HTML. Requires Tiptap.
- Success, error, warning and info toasts are now colored (`richColors={false}` on `Toaster` turns it off).
- New `FileTypeIcon`: a colored icon with the extension for PDF, Word, Excel, PowerPoint, images, audio, video, archives, code and text. `AttachmentCard`, `FileItem` and `FilePreview` use it.
- `ChatMessages` shows a rail of your messages on the right that expands on hover or focus to jump between them (`navigator={false}` turns it off).
- Images in `Markdown` open in `ImagePreview` when clicked.
- `Dropzone` now also accepts files dropped anywhere on the page, with a full-screen overlay (`screen={false}` turns it off), and has a smaller dashed-box look.
- New components: `AttachmentCard` (`chip` for a composer, `message` for sent files), `ImagePreview` (zoom, pan, several images, copy, download) and `FilePreview` (image, PDF, video, audio, CSV, code, text, and Word, Excel, PowerPoint through Office Online when the file has a public `url`).
- `PromptInput` files now show thumbnails and open a preview when given `file` or `url`; `ChatMessage` takes `attachments`.
- Flat look: components no longer cast shadows; floating layers are separated by their border.
- New components: `SettingsDialog` (with `SettingsTitle`, `SettingsGroup`), `SegmentedControl`, `InfoHint`, `SimpleBarChart`, `StepFrame`, `UpdatePrompt`, `BrandSync`.
- New optional theme variables: `--primary-image`, `--primary-hover-filter`, `--control-radius`, `--kami-font`, and `--tint-strength` (with `data-tint`).
- `KamiProvider theme` prop and `applyTheme()` for per-user or runtime themes.
- `PromptInput` redesigned: one compact row that becomes two for long text, scrolls inside, opens long text in a dialog or sheet (`expand`), and takes `maxLength` and `autoFocus`; quieter focus style and a grey disabled send button.
- `SidebarMenu`: items have a 4px gap, so the selected and hovered pills no longer touch.
- `Drawer`: a bottom drawer now shows a swipe handle and stays 32rem wide on large screens.
- Fixed `DateRangePicker`: the calendar now fills the popover instead of sitting to its left.
- Fixed `NumberField` having square corners: `rounded-control` was never defined.

## 0.4.1

- Added links to the live demo and docs, GitHub and npm; `homepage` now points to the docs site.
- The docs site has GitHub and npm links, and a Vercel config.
- Fixed the dark mode `Switch` example in the docs.

## 0.4.0

First release.

- Base UI components; a theme recolored by a single `--brand` variable, light and dark.
- Chat, sidebar, artifacts, audio and video players, motion effects.
- Kami Slide: slide frame and rail, presenter, outline editor, template picker, charts in 15 styles.
- Built-in text in English (default) and Vietnamese through `KamiProvider locale`.
