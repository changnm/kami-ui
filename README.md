# Kami UI

The shared component library for KamiMind products, **built on [Base UI](https://base-ui.com)** (components ported from shadcn's Base UI flavour). Color tokens follow shadcn naming, the rounded look comes from Kami Video/Music, and the font is Be Vietnam Pro. Apps differ only in color:

```css
:root { --brand: #7048e8; }
```

It also ships chat UI (`ChatMessages`, `PromptInput`…), conversation history for the sidebar and motion effects. `calendar`, `carousel`, `chart`, `command` and `markdown` are imported from subpaths, for example `@nmeowt/kami-ui/chart`.

## Internationalization

Built-in component text is available in English (default) and Vietnamese:

```tsx
<KamiProvider locale="vi">
  <App />
</KamiProvider>
```

`useLocale()` returns the current locale and `useMessages()` the matching strings. To add or change text, edit [`src/messages.ts`](src/messages.ts); TypeScript fails the build if a language is missing a key. Your own app text stays in your app.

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

## Adding a component

1. Write `src/<name>.tsx` and export it from `src/index.ts`. Include the file extension in internal imports (`./cn.ts`).
2. Put any built-in text in `src/messages.ts`, in both languages, and read it with `useMessages()`.
3. Add a demo at `docs/src/demos/<name>.tsx` and a line in `docs/src/content.ts`.

For components taken from `https://ui.shadcn.com/r/styles/base-nova/<name>.json`: make imports relative, switch icons to lucide, then match the radius and height of the existing components.
