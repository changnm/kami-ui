/** Reads the component props from src and writes docs/src/props.json. Run: bun run props */
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { API, SignatureKind } from "typescript/async"
import { PROP_DOCS } from "../docs/src/prop-docs.ts"
import type { Component, Prop } from "../docs/src/props-types.ts"

// Doc pages whose components do not live in a file of the same name, or that show only part of a file.
const PAGES: Record<string, [file: string, ...names: string[]]> = {
  "chat-message": ["chat", "ChatMessage", "ChatMessages", "ChatTyping", "ChatSuggestions"],
  "chat-tools": ["chat", "ChatThinking", "ChatTools"],
  "shimmer-text": ["motion", "ShimmerText"],
  "text-loop": ["motion", "TextLoop"],
  "number-ticker": ["motion", "NumberTicker"],
  "decode-text": ["motion", "DecodeText"],
  reveal: ["motion", "Reveal"],
  "shine-border": ["motion", "ShineBorder"],
  marquee: ["motion", "Marquee"],
  "sound-wave": ["motion", "SoundWave"],
  "user-menu": ["user-menu", "UserMenu"],
  "theme-selector": ["user-menu", "ThemeSelector"],
  sortable: ["sortable", "Sortable", "SortableItem", "SortableHandle"],
  slide: ["slide", "SlideFrame"],
  "slide-rail": ["slide", "SlideRail"],
  "zoom-control": ["editor-controls", "ZoomControl"],
  "table-size-picker": ["editor-controls", "TableSizePicker"],
}

// Props inherited from Base UI (or another library) that people look for first.
const COMMON = new Set([
  "value", "defaultValue", "onValueChange", "open", "defaultOpen", "onOpenChange", "checked", "defaultChecked",
  "onCheckedChange", "pressed", "defaultPressed", "onPressedChange", "disabled", "required", "name", "placeholder",
  "min", "max", "step", "orientation", "side", "align", "sideOffset", "multiple", "modal", "items", "delay",
  "mode", "selected", "swipeDirection", "snapPoints", "duration", "position",
])



const root = new URL("..", import.meta.url).pathname
const api = new API({ cwd: root })
const snapshot = await api.createSnapshot({ openProjects: ["tsconfig.json"] })
const { checker } = snapshot.getProjects()[0]!

const content = readFileSync(`${root}docs/src/content.ts`, "utf8")
const ids = [...content.matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1]!)

/** Text of the parameter list of `function Name(...)`, brackets balanced. */
function parameters(source: string, name: string) {
  const at = source.search(new RegExp(`function ${name}\\b\\s*(<[^(]*>)?\\(`))
  if (at < 0) return ""
  const start = source.indexOf("(", at)
  let depth = 0
  for (let i = start; i < source.length; i++) {
    if (source[i] === "(") depth++
    else if (source[i] === ")" && --depth === 0) return source.slice(start + 1, i)
  }
  return ""
}

/** `{ a, b = 1 }: Type` split into the defaults and the type text. */
function parse(params: string) {
  const defaults: Record<string, string> = {}
  const destructured: string[] = []
  if (!params.trim().startsWith("{")) return { defaults, destructured, annotation: params }
  let depth = 0, from = 1
  for (let i = 0; i < params.length; i++) {
    const c = params[i]!
    if ("{[(".includes(c)) depth++
    else if ("}])".includes(c)) depth--
    if ((c === "," && depth === 1) || (c === "}" && depth === 0)) {
      const item = params.slice(from, i).trim()
      const key = item.match(/^\w+/)?.[0]
      if (key) destructured.push(key)
      const match = item.match(/^(\w+)(?:\s*:\s*\w+)?\s*=\s*([\s\S]+)$/)
      if (match) defaults[match[1]!] = match[2]!.replace(/\s+/g, " ")
      from = i + 1
      if (depth === 0) return { defaults, destructured, annotation: params.slice(i + 1) }
    }
  }
  return { defaults, destructured, annotation: params }
}

function inherited(source: string, annotation: string) {
  const found: Component["extends"] = []
  for (const [, local, part] of annotation.matchAll(/\b(\w+Primitive)\b((?:\.[A-Z]\w*)*?)\.Props/g)) {
    const from = source.match(new RegExp(`import \\{[^}]*?(\\w+) as ${local}\\b[^}]*\\} from "@base-ui/react/([\\w-]+)"`))
    if (from) found.push({ label: `Base UI ${from[1]}${part}`, href: `https://base-ui.com/react/components/${from[2]}` })
  }
  for (const [, tag] of annotation.matchAll(/ComponentProps(?:WithoutRef)?<\s*["'](\w+)["']/g)) found.push({ label: `<${tag}>` })
  for (const [, name] of annotation.matchAll(/ComponentProps(?:WithoutRef)?<\s*typeof (\w+(?:\.\w+)?)/g)) found.push({ label: name!.replace("Primitive", "") })
  return [...new Map(found.map((f) => [f.label, f])).values()]
}

const short = (type: string) => {
  const text = type.replace(/ \| undefined$/, "").replace(/ \| null$/, "").replace(/import\("[^"]+"\)\./g, "")
  return text.length > 90 ? `${text.slice(0, 87)}…` : text
}

async function component(file: string, name: string, symbol: any): Promise<Component | undefined> {
  const signature = (await checker.getSignaturesOfType(await checker.getTypeOfSymbol(symbol), SignatureKind.Call))[0]
  if (!signature) return
  const source = readFileSync(file, "utf8")
  const { defaults, destructured, annotation } = parse(parameters(source, name))
  // On <input> and <textarea> the DOM attributes are the API; on other elements they are noise.
  const field = /ComponentProps<\s*["'](input|textarea)["']|Input(?:Primitive)?\b[\w.]*Props|typeof (Input|Textarea)\b/.test(annotation)
  const bases = inherited(source, annotation)
  const param = (await signature.getParameters())[0]
  const props: Prop[] = []
  if (param) {
    const type = await checker.getTypeOfSymbol(param)
    for (const property of await type.getProperties()) {
      const own = property.declarations.some((d: any) => d.path.toLowerCase().startsWith(`${root}src/`.toLowerCase()))
      const dom = property.declarations.every((d: any) => d.path.toLowerCase().includes("/@types/react/"))
      // `onSelect` is only an API of cmdk; elsewhere it is the DOM text-selection event.
      const common = property.name === "onSelect"
        ? property.declarations.some((d: any) => d.path.includes("/cmdk/"))
        : COMMON.has(property.name) && (!dom || (field && ["value", "defaultValue", "placeholder", "disabled"].includes(property.name)))
      if (!own && !common && !destructured.includes(property.name)) continue
      if (["className", "children", "style", "ref", "key"].includes(property.name)) continue
      const text = await checker.typeToString(await checker.getTypeOfSymbol(property))
      props.push({
        name: property.name,
        type: short(text),
        required: !(property.flags & 16777216) && !/\| undefined$/.test(text),
        default: defaults[property.name]?.replace("SLIDE_SIZE.width / SLIDE_SIZE.height", "16 / 9").replace("SLIDE_SIZE.width", "1280").replace("SLIDE_SIZE.height", "720").replace("INITIAL_DIMENSION", "{ width: 320, height: 200 }"),
        own,
      })
    }
  }
  props.sort((a, b) => Number(b.required) - Number(a.required) || Number(b.own) - Number(a.own))
  return { name, props, extends: bases }
}

const fail = (message: string): never => { throw new Error(message) }

/** Exported object and union types of src, by name, without their comments. */
const TYPES = new Map<string, string>()
for (const file of readdirSync(`${root}src`)) {
  const source = readFileSync(`${root}src/${file}`, "utf8")
  for (const match of source.matchAll(/^export (?:type|interface) (\w+)[^\n{=]*[={]/gm)) {
    let end = match.index! + match[0].length
    let depth = match[0].endsWith("{") ? 1 : 0
    for (; end < source.length; end++) {
      if ("{([".includes(source[end]!)) depth++
      else if ("})]".includes(source[end]!)) depth--
      if (depth === 0 && (source[end] === "\n" || source[end] === "}")) break
    }
    TYPES.set(match[1]!, source.slice(match.index, source[end] === "}" ? end + 1 : end).replace(/\/\*[\s\S]*?\*\/|\s\/\/.*$/gm, "").replace(/\n\s*\n/g, "\n"))
  }
}

/** Definitions of the types the props mention, including the types those mention. */
function typesOf(list: Component[]) {
  const found = new Set<string>()
  const scan = (text: string) => {
    for (const [word] of text.matchAll(/\b[A-Z]\w+/g)) {
      const definition = TYPES.get(word)
      if (definition && !found.has(definition)) {
        found.add(definition)
        scan(definition)
      }
    }
  }
  for (const c of list) for (const p of c.props) scan(p.type)
  return [...found]
}

const missing = new Set<string>()
const result: Record<string, { components: Component[]; types: string[] }> = {}
for (const id of ids) {
  const [base, ...names] = PAGES[id] ?? [id]
  const file = `${root}src/${base}.tsx`
  const module = await checker.getSymbolOfSourceFile(file)
  if (!module) throw new Error(`No source file for docs page "${id}": add it to PAGES in scripts/props.ts`)
  const exported = await module.getExports()
  const list: Component[] = []
  const wanted = names.map((n) => [...exported.values()].find((s) => s.name === n) ?? fail(`src/${base}.tsx has no export ${n}`))
  for (const symbol of wanted.length ? wanted : exported.values()) {
    if (!/^[A-Z][a-z]/.test(symbol.name)) continue
    const found = await component(file, symbol.name, symbol)
    if (found) list.push(found)
  }
  // The component the page is named after comes first.
  const main = id.replaceAll("-", "")
  list.sort((a, b) => Number(b.name.toLowerCase() === main) - Number(a.name.toLowerCase() === main))
  for (const c of list) for (const p of c.props) if (!PROP_DOCS[`${c.name}.${p.name}`] && !PROP_DOCS[p.name]) missing.add(`${c.name}.${p.name}`)
  result[id] = { components: list, types: typesOf(list) }
}
await api.close()
if (missing.size) fail(`Describe these props in docs/src/prop-docs.ts: ${[...missing].join(", ")}`)

writeFileSync(`${root}docs/src/props.json`, `${JSON.stringify(result, null, 1)}\n`)
