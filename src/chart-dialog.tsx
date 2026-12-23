"use client"

/* Hộp thoại chèn/sửa biểu đồ: loại ở bên trái, biến thể ở trên, xem trước, dữ liệu và hiển thị ở dưới. */
import { useMessages } from "./i18n.tsx"
import { useRef, useState, type ChangeEvent, type ClipboardEvent, type ReactNode } from "react"
import { PlusIcon, Trash2Icon, UploadIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { cn } from "./cn.ts"
import { ColorPicker } from "./color-picker.tsx"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./dialog.tsx"
import { Input } from "./input.tsx"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select.tsx"
import { CHART_CATEGORIES, CHART_PALETTE, ChartTypeIcon, SlideChart, defaultChart, isPolarChart, type SlideChartData } from "./slide-chart.tsx"
import { Switch } from "./switch.tsx"

export * from "./slide-chart.tsx"

/** "1.234,5", "1,234.5", "42%" đều đọc được. */
function parseNumber(text: string) {
  let t = text.replace(/[^\d,.-]/g, "")
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".")
  else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, "")
  else t = t.replace(",", ".")
  return Number(t) || 0
}

const splitRows = (text: string) => {
  const lines = text.replace(/\r\n?/g, "\n").replace(/\n+$/, "").split("\n")
  const sep = lines[0]!.includes("\t") ? "\t" : lines[0]!.includes(";") ? ";" : ","
  return lines.map((l) => l.split(sep))
}

/** Bảng dữ liệu: dòng đầu là tên chuỗi, cột đầu là nhãn. Dán được cả vùng từ Excel/Sheets, nhập được CSV/TSV. */
function DataTable({ chart, onChange }: { chart: SlideChartData; onChange: (c: SlideChartData) => void }) {
  const m = useMessages()
  const file = useRef<HTMLInputElement>(null)
  const polar = isPolarChart(chart.type)
  const series = polar ? chart.series.slice(0, 1) : chart.series

  // Ghi một vùng ô bắt đầu từ (row, col); -1 là hàng tên chuỗi hoặc cột nhãn.
  const write = (row: number, col: number, cells: string[][]) => {
    const rows = Math.max(chart.categories.length, row + cells.length)
    const cols = Math.max(chart.series.length, col + Math.max(...cells.map((r) => r.length)))
    const categories = Array.from({ length: rows }, (_, i) => chart.categories[i] ?? "")
    const next = Array.from({ length: cols }, (_, s) => ({ name: chart.series[s]?.name ?? m.seriesName(s + 1), data: Array.from({ length: rows }, (_, i) => chart.series[s]?.data[i] ?? 0) }))
    cells.forEach((line, dr) => line.forEach((text, dc) => {
      const r = row + dr
      const c = col + dc
      if (r < 0 && c >= 0) next[c]!.name = text
      else if (r >= 0 && c < 0) categories[r] = text
      else if (r >= 0 && c >= 0) next[c]!.data[r] = parseNumber(text)
    }))
    onChange({ ...chart, categories, series: next })
  }
  const paste = (row: number, col: number) => (e: ClipboardEvent) => {
    const text = e.clipboardData.getData("text")
    if (!/[\t\n]/.test(text)) return
    e.preventDefault()
    write(row, col, splitRows(text))
  }
  const importFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0]
    e.target.value = ""
    if (!picked) return
    const [head = [], ...body] = splitRows((await picked.text()).replace(/^\uFEFF/, ""))
    onChange({ ...chart, categories: body.map((r) => r[0] ?? ""), series: head.slice(1).map((name, s) => ({ name, data: body.map((r) => parseNumber(r[s + 1] ?? "")) })) })
  }
  const cell = "h-8 border-0 bg-transparent px-2 shadow-none"

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase">{m.data}</span>
        <Button variant="outline" size="sm" onClick={() => file.current?.click()}><UploadIcon />{m.importCsv}</Button>
        <input ref={file} type="file" accept=".csv,.tsv,.txt" hidden onChange={importFile} />
      </div>
      <p className="text-xs text-muted-foreground">{m.pasteHint}{polar && m.polarHint}</p>
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="min-w-28 px-3 text-left text-xs font-medium text-muted-foreground uppercase">{m.labelColumn}</th>
              {series.map((s, c) => (
                <th key={c} className="min-w-32 border-l p-1">
                  <div className="flex items-center">
                    <Input aria-label={m.seriesNameField(c + 1)} value={s.name} onChange={(e) => write(-1, c, [[e.target.value]])} onPaste={paste(-1, c)} className={cn(cell, "font-medium")} />
                    {series.length > 1 && <Button variant="ghost" size="icon-xs" aria-label={m.removeSeries(s.name)} onClick={() => onChange({ ...chart, series: chart.series.filter((_, i) => i !== c) })}><Trash2Icon /></Button>}
                  </div>
                </th>
              ))}
              <th className="w-10 border-l">{!polar && <Button variant="ghost" size="icon-sm" aria-label={m.addSeries} onClick={() => write(-1, chart.series.length, [[m.seriesName(chart.series.length + 1)]])}><PlusIcon /></Button>}</th>
            </tr>
          </thead>
          <tbody>
            {chart.categories.map((name, r) => (
              <tr key={r} className="border-t">
                <td className="p-1"><Input aria-label={m.rowLabel(r + 1)} value={name} onChange={(e) => write(r, -1, [[e.target.value]])} onPaste={paste(r, -1)} className={cell} /></td>
                {series.map((s, c) => (
                  <td key={c} className="border-l p-1"><Input type="number" aria-label={m.cell(s.name, r + 1)} value={s.data[r] ?? 0} onChange={(e) => write(r, c, [[e.target.value]])} onPaste={paste(r, c)} className={cn(cell, "tabular-nums")} /></td>
                ))}
                <td className="border-l text-center">{chart.categories.length > 1 && <Button variant="ghost" size="icon-xs" aria-label={m.removeRow(r + 1)} onClick={() => onChange({ ...chart, categories: chart.categories.filter((_, i) => i !== r), series: chart.series.map((s) => ({ ...s, data: s.data.filter((_, i) => i !== r) })) })}><Trash2Icon /></Button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button variant="ghost" size="sm" className="self-start" onClick={() => write(chart.categories.length, -1, [[""]])}><PlusIcon />{m.addRow}</Button>
    </div>
  )
}

const Heading = ({ children }: { children: ReactNode }) => <span className="text-xs font-semibold text-muted-foreground uppercase">{children}</span>

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <label className="flex items-center justify-between gap-3 text-sm">{label}<Switch checked={checked} onCheckedChange={onChange} /></label>
}

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: Record<T, string>; onChange: (v: T) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      {label}
      <Select value={value} onValueChange={(v) => onChange(v as T)} items={options}>
        <SelectTrigger aria-label={label} className="w-44"><SelectValue /></SelectTrigger>
        <SelectContent>{Object.entries(options).map(([id, text]) => <SelectItem key={id} value={id}>{text as string}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  )
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Có thì là sửa, không thì là chèn mới. */
  value?: SlideChartData
  onSubmit: (chart: SlideChartData) => void
  /** App tự vẽ (ví dụ canvas) thì truyền vào đây, để bản xem trước đúng như trên slide. */
  renderPreview?: (chart: SlideChartData) => ReactNode
}

export function ChartDialog({ open, onOpenChange, ...props }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[min(46rem,calc(100dvh-2rem))] flex-col sm:max-w-5xl">
        {/* Form nằm trong popup nên mỗi lần mở lại bắt đầu từ dữ liệu gốc. */}
        <Form {...props} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function Form({ value, onSubmit, onClose, renderPreview }: Omit<Props, "open" | "onOpenChange"> & { onClose: () => void }) {
  const m = useMessages()
  const [chart, setChart] = useState<SlideChartData>(value ?? defaultChart(m))
  const [category, setCategory] = useState<string>(() => CHART_CATEGORIES.find((c) => (c.types as readonly string[]).includes(chart.type))!.id)
  const patch = (p: Partial<SlideChartData>) => setChart((c) => ({ ...c, ...p }))
  const current = CHART_CATEGORIES.find((c) => c.id === category)!
  const polar = isPolarChart(chart.type)
  const palette = chart.palette?.length ? chart.palette : CHART_PALETTE
  const swatches = polar ? chart.categories : chart.series.map((s) => s.name)

  return (
    <>
      <DialogHeader>
        <DialogTitle>{value ? m.editChart : m.addChart}</DialogTitle>
        <DialogDescription>{m.chartHelp}</DialogDescription>
      </DialogHeader>
      <div className="flex min-h-0 min-w-0 flex-1 gap-4 max-sm:flex-col">
        <div role="group" aria-label={m.chartGroups} className="flex shrink-0 flex-col gap-1 overflow-y-auto border-r pr-3 max-sm:flex-row max-sm:overflow-x-auto max-sm:border-r-0 max-sm:pr-0">
          {CHART_CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === category} onClick={() => { setCategory(c.id); if (!(c.types as readonly string[]).includes(chart.type)) patch({ type: c.types[0] }) }} className="focus-ring flex shrink-0 items-center gap-2 rounded-xl px-3 py-1.5 text-sm whitespace-nowrap hover:bg-muted aria-pressed:bg-muted aria-pressed:font-medium aria-pressed:text-primary">
              <ChartTypeIcon type={c.types[0]} className="h-4 w-6" />{m.chartCategory[c.id]}
            </button>
          ))}
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-1">
          <div role="group" aria-label={m.chartStyles} className="flex shrink-0 flex-wrap gap-2 border-b pb-3">
            {current.types.map((type) => (
              <button key={type} type="button" title={m.chartType[type]} aria-label={m.chartType[type]} aria-pressed={chart.type === type} onClick={() => patch({ type })} className="focus-ring rounded-xl border-2 p-2 hover:bg-muted aria-pressed:border-primary">
                <ChartTypeIcon type={type} />
              </button>
            ))}
          </div>
          <div className="shrink-0 rounded-xl border bg-white p-4 text-slate-900">
            {renderPreview?.(chart) ?? <SlideChart chart={chart} className="h-72" />}
          </div>
          <label className="flex flex-col gap-1.5"><Heading>{m.title}</Heading><Input value={chart.title} onChange={(e) => patch({ title: e.target.value })} /></label>
          <label className="flex flex-col gap-1.5"><Heading>{m.description}</Heading><Input value={chart.description ?? ""} onChange={(e) => patch({ description: e.target.value })} /></label>
          <DataTable chart={chart} onChange={setChart} />
          <div className="flex flex-col gap-2">
            <Heading>{m.color}</Heading>
            <div className="flex flex-wrap gap-3">
              {swatches.map((name, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm">
                  <ColorPicker compact ariaLabel={m.colorOf(name || m.item(i + 1))} swatches={CHART_PALETTE.map((c) => ({ value: c.toLowerCase(), label: c }))} value={palette[i % palette.length]!.toLowerCase()} onChange={(hex) => patch({ palette: Array.from({ length: Math.max(swatches.length, palette.length) }, (_, k) => (k === i ? hex : palette[k % palette.length]!)) })} />
                  {name || m.item(i + 1)}
                </div>
              ))}
            </div>
          </div>
          <div className="flex max-w-sm flex-col gap-3">
            <Heading>{m.display}</Heading>
            <Toggle label={m.legend} checked={chart.showLegend ?? true} onChange={(showLegend) => patch({ showLegend })} />
            {(chart.showLegend ?? true) && <Choice label={m.legendPosition} value={chart.legendPosition ?? "auto"} options={{ auto: m.auto, bottom: m.bottom, right: m.right, left: m.left }} onChange={(legendPosition) => patch({ legendPosition })} />}
            {!polar && <Toggle label={m.gridLines} checked={chart.showGrid ?? true} onChange={(showGrid) => patch({ showGrid })} />}
            {!polar && <Toggle label={m.axes} checked={chart.showAxis ?? true} onChange={(showAxis) => patch({ showAxis })} />}
            <Toggle label={m.valueLabels} checked={chart.showValues ?? false} onChange={(showValues) => patch({ showValues })} />
            {chart.showValues && <Choice label={m.labelContent} value={chart.valueLabelMode ?? "value"} options={{ value: m.value, percent: m.percent, both: m.both }} onChange={(valueLabelMode) => patch({ valueLabelMode })} />}
            {chart.type.startsWith("stacked") && <Toggle label={m.totals} checked={chart.showTotals ?? false} onChange={(showTotals) => patch({ showTotals })} />}
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="ghost" onClick={onClose}>{m.cancel}</Button>
        <Button onClick={() => { onSubmit(chart); onClose() }}>{value ? m.save : m.insertChart}</Button>
      </DialogFooter>
    </>
  )
}
