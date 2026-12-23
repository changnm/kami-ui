<p align="center">
  <img src="https://raw.githubusercontent.com/changnm/kami-ui/main/design/logo/kami-ui.svg" alt="Kami UI" width="240">
</p>

<p align="center">
  React component library built on <a href="https://base-ui.com">Base UI</a> and styled for Tailwind CSS v4.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@nmeowt/kami-ui"><img src="https://img.shields.io/npm/v/@nmeowt/kami-ui" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@nmeowt/kami-ui"><img src="https://img.shields.io/npm/dm/@nmeowt/kami-ui" alt="npm downloads"></a>
  <a href="https://github.com/changnm/kami-ui/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@nmeowt/kami-ui" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/types-included-3178c6" alt="TypeScript types included">
</p>

<p align="center">
  <a href="https://kami-ui-nmeowt.vercel.app"><b>Live demo and docs</b></a> ·
  <a href="https://github.com/changnm/kami-ui">GitHub</a> ·
  <a href="https://www.npmjs.com/package/@nmeowt/kami-ui">npm</a>
</p>

## Features

- **Accessible primitives.** Keyboard, focus, overlays and screen reader support come from Base UI.
- **One-variable theming.** Set `--brand` and the primary, ring and chart colors follow, in light and dark.
- **Beyond the basics.** Chat UI, conversation history, artifacts, audio and video players, slide decks and motion effects.
- **Two languages.** Built-in text in English and Vietnamese.
- **TypeScript and ESM.** Type declarations are included.
- **Works with or without Tailwind.** Import the theme, or the prebuilt stylesheet.

## Installation

```bash
npm install @nmeowt/kami-ui
# or: pnpm add @nmeowt/kami-ui
# or: yarn add @nmeowt/kami-ui
# or: bun add @nmeowt/kami-ui
```

Requires React 19.

## Quick start

**1. Load the CSS.** With Tailwind CSS v4:

```css
@import "tailwindcss";
@import "@nmeowt/kami-ui/theme.css";
@import "@nmeowt/kami-ui/fonts.css"; /* Be Vietnam Pro, optional */

#root { isolation: isolate; } /* keeps popups above the app */
```

Without Tailwind, or on Tailwind v3:

```css
@import "@nmeowt/kami-ui/styles.css"; /* prebuilt, includes a CSS reset */
@import "@nmeowt/kami-ui/fonts.css";
```

**2. Wrap your app and use components.** `KamiProvider` sets up tooltips and toasts.

```tsx
import { Button, KamiProvider, toast } from '@nmeowt/kami-ui';

export function App() {
  return (
    <KamiProvider>
      <Button onClick={() => toast('Saved')}>Save</Button>
    </KamiProvider>
  );
}
```

## Theming

```css
:root { --brand: #7048e8; }
```

Other tokens such as `--background`, `--card` and `--border` can be overridden too. Use `light-dark(light, dark)` to set both themes:

```css
:root { --background: light-dark(#f4f6fc, #050813); }
```

Dark mode is enabled with the `.dark` class or `data-theme="dark"`, or from code:

```tsx
import { Switch, useTheme } from '@nmeowt/kami-ui';

export function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  return <Switch aria-label="Dark mode" checked={theme === 'dark'} onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')} />;
}
```

## Components

| Group | Components |
| --- | --- |
| Actions | Button, ButtonGroup, Toggle, ToggleGroup, Toolbar |
| Forms | Input, Textarea, Field, InputGroup, Label, NumberField, Select, Combobox, Checkbox, RadioGroup, Switch, Slider, ColorPicker, Calendar, Dropzone, OtpField, MultiSelect, DateRangePicker, ImageCropDialog |
| Overlays | Dialog, AlertDialog, Sheet, Drawer, Popover, Tooltip, DropdownMenu, ContextMenu, Command, Toast, ConfirmDialog |
| Navigation | Tabs, Breadcrumb, Pagination, Sidebar, Accordion, Collapsible |
| Display | Card, Badge, Avatar, Alert, Empty, Table, Chart, Carousel, Progress, Spinner, Skeleton, Separator, ScrollArea, Kbd, Panel, Stepper, ErrorState |
| Chat | PromptInput, ChatMessage, ChatMessages, ChatTools, Markdown, CodeBlock, Artifact |
| Sidebar | ConversationList |
| Effects | ShimmerText, TextLoop, NumberTicker, DecodeText, Reveal, ShineBorder, Marquee, SoundWave |
| Data | DataTable, StatCard |
| Product | PricingCard, UserMenu, ThemeSelector, AudioPlayer, Feedback, CookieBanner, VideoPlayer |
| Slide | SlideFrame, SlideRail, SlidePresenter, OutlineEditor, TemplatePicker, DeckCard, GenerationProgress, ChartDialog, ZoomControl, TableSizePicker |

## Optional dependencies

These are imported from subpaths. Install the extra library only if you use them.

| Import | Also install |
| --- | --- |
| `@nmeowt/kami-ui/calendar` | `react-day-picker date-fns` |
| `@nmeowt/kami-ui/date-range-picker` | `react-day-picker date-fns` |
| `@nmeowt/kami-ui/carousel` | `embla-carousel-react` |
| `@nmeowt/kami-ui/chart`, `@nmeowt/kami-ui/chart-dialog` | `recharts` |
| `@nmeowt/kami-ui/command` | `cmdk` |
| `@nmeowt/kami-ui/image-crop` | `react-easy-crop` |
| `@nmeowt/kami-ui/markdown` | `react-markdown remark-gfm` |

## Internationalization

Built-in component text is English by default:

```tsx
<KamiProvider locale="vi">
  <App />
</KamiProvider>
```

`useLocale()` returns the current locale and `useMessages()` the matching strings. Your own app text stays in your app.

## Browser support

The theme uses `light-dark()` and `oklch(from …)`: Chrome 123, Safari 18, Firefox 128 or newer.

## Development

Requires [Bun](https://bun.sh) 1.3 or newer.

```bash
bun install
bun run dev         # site (landing, docs, blocks, themes): http://localhost:5174
bun run build       # creates dist/
bun run watch       # continuous build, for linking into an app
bun run typecheck
bun run build:docs  # static docs in docs/dist
```

Installing, local linking, theming and publishing are covered under Guides in the docs, in English and Vietnamese.

### Adding a component

1. Write `src/<name>.tsx` and export it from `src/index.ts`. Include the file extension in internal imports (`./cn.ts`).
2. Put any built-in text in `src/messages.ts`, in both languages, and read it with `useMessages()`.
3. Add a demo at `docs/src/demos/<name>.tsx` and a line in `docs/src/content.ts`.

For components taken from `https://ui.shadcn.com/r/styles/base-nova/<name>.json`: make imports relative, switch icons to lucide, then match the radius and height of the existing components.

## License

[MIT](https://github.com/changnm/kami-ui/blob/main/LICENSE). Some components are adapted from [shadcn/ui](https://ui.shadcn.com).
