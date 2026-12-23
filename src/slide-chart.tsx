"use client"

/* Biểu đồ cho slide: 15 kiểu, dữ liệu cùng dạng với Kami Slide. Cần recharts. */
import { MESSAGES, useMessages, type Messages } from "./i18n.tsx"
import type { CSSProperties } from "react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Line, LineChart, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts"
import { cn } from "./cn.ts"

export const CHART_CATEGORIES = [
  { id: "column", label: "Column", types: ["bar", "stacked-bar", "full-stacked-bar"] },
  { id: "bar", label: "Bar", types: ["horizontal-bar", "stacked-horizontal-bar", "full-stacked-horizontal-bar"] },
  { id: "line", label: "Line", types: ["line-plain", "line", "smooth-line"] },
  { id: "pie", label: "Pie", types: ["pie", "donut"] },
  { id: "area", label: "Area", types: ["area", "stacked-area", "full-stacked-area"] },
  { id: "scatter", label: "Scatter", types: ["scatter"] },
] as const

export type SlideChartType = (typeof CHART_CATEGORIES)[number]["types"][number]

export const CHART_TYPE_NAMES = MESSAGES.en.chartType

export type SlideChartData = {
  type: SlideChartType
  title: string
  description?: string
  /** Nhãn trục ngang, hoặc nhãn từng lát của biểu đồ tròn. */
  categories: string[]
  series: { name: string; data: number[] }[]
  showLegend?: boolean
  showGrid?: boolean
  showAxis?: boolean
  showValues?: boolean
  valueLabelMode?: "value" | "percent" | "both"
  /** Tổng mỗi cột, chỉ cho biểu đồ chồng (không tính loại 100%). */
  showTotals?: boolean
  legendPosition?: "auto" | "bottom" | "right" | "left"
  palette?: string[]
}

export const CHART_PALETTE = ["#2563EB", "#0EA5E9", "#F97316", "#14B8A6", "#8B5CF6", "#EF4444", "#84CC16"]

/** Sample chart in the language of the given messages. */
export const defaultChart = (m: Messages): SlideChartData => ({
  type: "bar",
  title: m.chartSample.title,
  categories: ["Q1", "Q2", "Q3", "Q4"],
  series: [{ name: m.chartSample.revenue, data: [42, 58, 76, 91] }, { name: m.chartSample.target, data: [38, 52, 70, 86] }],
  showLegend: true,
  showGrid: true,
  showAxis: true,
})

export const DEFAULT_CHART = defaultChart(MESSAGES.en)

export const isPolarChart = (type: SlideChartType) => type === "pie" || type === "donut"

export function SlideChart({ chart, className, style }: { chart: SlideChartData; className?: string; style?: CSSProperties }) {
  const m = useMessages()
  const number = new Intl.NumberFormat(m.tag, { maximumFractionDigits: 2 })
  const { type, categories, series, showGrid = true, showAxis = true, showValues, showLegend = true, valueLabelMode = "value" } = chart
  const palette = chart.palette?.length ? chart.palette : CHART_PALETTE
  const color = (i: number) => palette[i % palette.length]!
  const polar = isPolarChart(type)
  const stacked = type.includes("stacked")
  const full = type.startsWith("full-")
  const horizontal = type.includes("horizontal")

  const value = (s: number, i: number) => series[s]?.data[i] ?? 0
  const label = (s: number, i: number) => {
    const v = value(s, i)
    // Phần trăm tính trên đúng "cái toàn thể" đang vẽ: cả cột khi chồng, cả chuỗi khi đứng riêng.
    const whole = stacked ? series.reduce((sum, _, k) => sum + value(k, i), 0) : categories.reduce((sum, _, k) => sum + value(s, k), 0)
    const share = `${whole ? Math.round((v / whole) * 100) : 0}%`
    return valueLabelMode === "percent" ? share : valueLabelMode === "both" ? `${number.format(v)} (${share})` : number.format(v)
  }
  const data = categories.map((name, i) => ({
    name,
    total: number.format(series.reduce((sum, _, s) => sum + value(s, i), 0)),
    ...Object.fromEntries(series.flatMap((_, s) => [[`v${s}`, value(s, i)], [`l${s}`, label(s, i)]])),
  }))

  const position = !chart.legendPosition || chart.legendPosition === "auto" ? (polar ? "right" : "bottom") : chart.legendPosition
  // Chú giải vẽ bằng HTML: Legend của recharts đo sai chiều cao khi slide bị thu phóng bằng CSS.
  const legend = showLegend && (
    <ul className={cn("flex shrink-0 justify-center gap-x-4 gap-y-1 text-[0.875em]", position === "bottom" ? "flex-wrap" : "flex-col")}>
      {(polar ? categories : series.map((s) => s.name)).map((name, i) => (
        <li key={i} className="flex items-center gap-1.5"><span className="size-[0.75em] rounded-[0.15em]" style={{ background: color(i) }} />{name}</li>
      ))}
    </ul>
  )
  const tick = { fill: "currentColor", fillOpacity: 0.65, fontSize: "0.8em" }
  const text = { fill: "currentColor", fontSize: "0.75em" }
  const grid = showGrid && <CartesianGrid stroke="currentColor" strokeOpacity={0.14} vertical={horizontal} horizontal={!horizontal} />
  const percentAxis = full ? (v: number) => `${Math.round(v * 100)}%` : (v: number) => number.format(v)
  const nameAxis = { dataKey: "name", type: "category" as const, tick, tickLine: false, stroke: "currentColor", strokeOpacity: 0.25, hide: !showAxis }
  const valueAxis = { type: "number" as const, tick, tickLine: false, axisLine: false, tickFormatter: percentAxis, hide: !showAxis }
  const tooltip = <Tooltip cursor={{ fill: "currentColor", fillOpacity: 0.06 }} contentStyle={{ background: "#fff", color: "#111", borderRadius: 10, border: "1px solid #e5e5e5" }} />
  const margin = { top: 20, right: chart.showTotals && horizontal ? 36 : 12, bottom: 4, left: 0 }

  let plot
  if (polar) {
    const total = categories.reduce((sum, _, i) => sum + value(0, i), 0)
    plot = (
      <PieChart>
        {tooltip}
        <Pie data={data} dataKey="v0" nameKey="name" innerRadius={type === "donut" ? "55%" : 0} outerRadius="85%" isAnimationActive={false} label={showValues ? ({ index }: { index?: number }) => label(0, index ?? 0) : false}>
          {data.map((_, i) => <Cell key={i} fill={color(i)} stroke="none" />)}
        </Pie>
        {type === "donut" && <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="currentColor" style={{ fontWeight: 700 }}>{number.format(total)}</text>}
      </PieChart>
    )
  } else if (type === "scatter") {
    plot = (
      <ScatterChart margin={margin}>
        {grid}
        <XAxis {...nameAxis} allowDuplicatedCategory={false} />
        <YAxis {...valueAxis} dataKey="y" />
        {tooltip}
        {series.map((s, k) => (
          <Scatter key={k} name={s.name} data={categories.map((name, i) => ({ name, y: value(k, i), l: label(k, i) }))} dataKey="y" fill={color(k)} isAnimationActive={false}>
            {showValues && <LabelList dataKey="l" position="top" {...text} />}
          </Scatter>
        ))}
      </ScatterChart>
    )
  } else if (type.includes("line")) {
    plot = (
      <LineChart data={data} margin={margin}>
        {grid}
        <XAxis {...nameAxis} />
        <YAxis {...valueAxis} />
        {tooltip}
        {series.map((s, k) => (
          <Line key={k} name={s.name} dataKey={`v${k}`} stroke={color(k)} strokeWidth={2.5} type={type === "smooth-line" ? "monotone" : "linear"} dot={type === "line-plain" ? false : { r: 4, fill: color(k) }} isAnimationActive={false}>
            {showValues && <LabelList dataKey={`l${k}`} position="top" {...text} />}
          </Line>
        ))}
      </LineChart>
    )
  } else if (type.includes("area")) {
    plot = (
      <AreaChart data={data} margin={margin} stackOffset={full ? "expand" : "none"}>
        {grid}
        <XAxis {...nameAxis} />
        <YAxis {...valueAxis} />
        {tooltip}
        {series.map((s, k) => (
          <Area key={k} name={s.name} dataKey={`v${k}`} stackId={stacked ? "all" : undefined} stroke={color(k)} fill={color(k)} fillOpacity={stacked ? 0.75 : 0.3} isAnimationActive={false}>
            {showValues && <LabelList dataKey={`l${k}`} position="top" {...text} />}
          </Area>
        ))}
        {stacked && !full && chart.showTotals && <Area dataKey={() => 0} stackId="all" legendType="none" tooltipType="none" stroke="none" fill="none" isAnimationActive={false}><LabelList dataKey="total" position="top" offset={18} {...text} fontWeight={700} /></Area>}
      </AreaChart>
    )
  } else {
    plot = (
      <BarChart data={data} margin={margin} layout={horizontal ? "vertical" : "horizontal"} stackOffset={full ? "expand" : "none"}>
        {grid}
        {horizontal ? <XAxis {...valueAxis} /> : <XAxis {...nameAxis} />}
        {horizontal ? <YAxis {...nameAxis} width={56} /> : <YAxis {...valueAxis} />}
        {tooltip}
        {series.map((s, k) => {
          const last = k === series.length - 1
          const round: [number, number, number, number] = stacked && !last ? [0, 0, 0, 0] : horizontal ? [0, 6, 6, 0] : [6, 6, 0, 0]
          return (
            <Bar key={k} name={s.name} dataKey={`v${k}`} stackId={stacked ? "all" : undefined} fill={color(k)} radius={round} isAnimationActive={false}>
              {showValues && <LabelList dataKey={`l${k}`} position={stacked ? "center" : horizontal ? "right" : "top"} {...text} fill={stacked ? "#fff" : "currentColor"} />}
              {stacked && !full && last && chart.showTotals && <LabelList dataKey="total" position={horizontal ? "right" : "top"} {...text} fontWeight={700} />}
            </Bar>
          )
        })}
      </BarChart>
    )
  }

  const empty = !categories.length || !series.some((s) => s.data.some((v) => v !== 0))
  return (
    <figure className={cn("flex h-80 w-full min-w-0 flex-col gap-1", className)} style={style}>
      {chart.title && <figcaption className="text-[1.25em] font-bold">{chart.title}</figcaption>}
      {chart.description && <p className="text-[0.875em] opacity-70">{chart.description}</p>}
      <div className={cn("flex min-h-0 flex-1 gap-2", position === "bottom" ? "flex-col" : position === "left" ? "flex-row-reverse items-center" : "items-center")}>
        <div className="min-h-0 min-w-0 flex-1 self-stretch" role="img" aria-label={`${m.chartType[type]}: ${chart.title}`}>
          {empty ? <div className="flex h-full items-center justify-center opacity-60">{m.chartEmpty}</div> : <ResponsiveContainer initialDimension={{ width: 400, height: 240 }}>{plot}</ResponsiveContainer>}
        </div>
        {!empty && legend}
      </div>
    </figure>
  )
}

/** Hình nhỏ của một kiểu biểu đồ; màu cố định để nhìn ra dạng chồng hay ghép. */
export function ChartTypeIcon({ type, className }: { type: SlideChartType; className?: string }) {
  const [a, b] = ["#2563EB", "#F97316"]
  const full = type.startsWith("full-")
  const stacked = type.includes("stacked")
  const heights = [[10, 16, 8], [6, 6, 14]]
  let shape
  if (type === "pie" || type === "donut") {
    shape = (
      <g transform="translate(24 16)">
        <circle r="12" fill="#94A3B8" />
        <path d="M0 0V-12A12 12 0 0 1 12 0Z" fill={a} />
        <path d="M0 0H12A12 12 0 0 1 -6 10.4Z" fill={b} />
        {type === "donut" && <circle r="5.5" fill="var(--popover, #fff)" />}
      </g>
    )
  } else if (type === "scatter") {
    shape = [[10, 22], [18, 16], [27, 19], [35, 9], [41, 13]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill={i % 2 ? b : a} />)
  } else if (type.includes("line")) {
    const smooth = type === "smooth-line"
    shape = [[smooth ? "M8 22C14 22 14 12 20 12S28 18 32 18 38 7 44 7" : "M8 22L20 12L32 18L44 7", a], [smooth ? "M8 26C14 26 14 21 20 21S28 25 32 25 38 16 44 16" : "M8 26L20 21L32 25L44 16", b]].map(([d, c]) => (
      <g key={c}><path d={d} fill="none" stroke={c} strokeWidth="2" />{type === "line" && d!.match(/\d+ \d+(?=L|$)/g)!.map((p) => <circle key={p} cx={p.split(" ")[0]} cy={p.split(" ")[1]} r="2" fill={c} />)}</g>
    ))
  } else if (type.includes("area")) {
    shape = (
      <>
        <path d={full ? "M7 4H44V28H7Z" : "M7 28V16L20 8L32 14L44 5V28Z"} fill={b} fillOpacity={stacked ? 1 : 0.5} />
        <path d="M7 28V22L20 17L32 22L44 14V28Z" fill={a} fillOpacity={stacked ? 1 : 0.7} />
      </>
    )
  } else {
    const bars = [0, 1, 2].flatMap((i) => {
      const [x, y] = [heights[0]![i]!, heights[1]![i]!]
      const scale = full ? 22 / (x + y) : 1
      const slot = 10 + i * 12
      const parts = stacked
        ? [[slot, 0, x * scale, 8, a], [slot, x * scale, y * scale, 8, b]]
        : [[slot, 0, x + 4, 4.5, a], [slot + 4.5, 0, y + 4, 4.5, b]]
      return parts as [number, number, number, number, string][]
    })
    // Bản nằm ngang là bản đứng xoay đi: trục thành dọc, cột chạy sang phải.
    shape = <g transform={type.includes("horizontal") ? "translate(2 -4) rotate(90 24 16)" : undefined}>{bars.map(([x, from, h, w, c], i) => <rect key={i} x={x} y={28 - from - h} width={w} height={h} fill={c} />)}</g>
  }
  return (
    <svg viewBox="0 0 48 32" aria-hidden className={cn("h-8 w-12", className)}>
      {!isPolarChart(type) && <path d="M6 3V28H45" fill="none" stroke="#94A3B8" strokeOpacity="0.5" />}
      {shape}
    </svg>
  )
}
