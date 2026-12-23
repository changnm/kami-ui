"use client"

import { useMessages } from "./i18n.tsx"
import { useState, type ReactNode } from "react"
import { ArrowDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon, ChevronsUpDownIcon, SearchIcon } from "lucide-react"
import { Button } from "./button.tsx"
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group.tsx"
import { Spinner } from "./spinner.tsx"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table.tsx"

export type Column<T> = {
  key: keyof T & string
  title: string
  render?: (row: T) => ReactNode
  sortable?: boolean
}

/**
 * Bảng có tìm kiếm, sắp xếp và phân trang trên dữ liệu đã tải về.
 * Dữ liệu phân trang từ server thì dùng Table và tự điều khiển.
 */
export function DataTable<T>({ columns, rows, rowKey, pageSize = 10, searchable, loading, empty, actions }: {
  columns: readonly Column<T>[]
  rows: readonly T[]
  rowKey: (row: T) => string
  pageSize?: number
  searchable?: boolean
  loading?: boolean
  empty?: string
  actions?: ReactNode
}) {
  const m = useMessages()
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<{ key: keyof T & string; desc: boolean }>()
  const [page, setPage] = useState(0)

  const q = query.trim().toLocaleLowerCase(m.tag)
  let list = q ? rows.filter((r) => columns.some((c) => String(r[c.key] ?? "").toLocaleLowerCase(m.tag).includes(q))) : [...rows]
  if (sort) {
    list = [...list].sort((a, b) => {
      const x = a[sort.key], y = b[sort.key]
      const n = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), m.tag, { numeric: true })
      return sort.desc ? -n : n
    })
  }
  const pages = Math.max(1, Math.ceil(list.length / pageSize))
  const current = Math.min(page, pages - 1)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      {(searchable || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {searchable && (
            <InputGroup className="max-w-xs">
              <InputGroupAddon><SearchIcon /></InputGroupAddon>
              <InputGroupInput aria-label={m.searchTable} placeholder={m.search} value={query} onChange={(e) => { setQuery(e.target.value); setPage(0) }} />
            </InputGroup>
          )}
          {actions}
        </div>
      )}
      <div className="overflow-x-auto rounded-2xl border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((c) => {
                const active = sort?.key === c.key
                return (
                  <TableHead key={c.key} aria-sort={active ? (sort.desc ? "descending" : "ascending") : undefined}>
                    {c.sortable ? (
                      <Button variant="ghost" size="sm" className="-ml-3" onClick={() => setSort(active && sort.desc ? undefined : { key: c.key, desc: active })}>
                        {c.title}{active ? (sort.desc ? <ArrowDownIcon /> : <ArrowUpIcon />) : <ChevronsUpDownIcon className="opacity-50" />}
                      </Button>
                    ) : c.title}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading || !list.length ? (
              <TableRow><TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">{loading ? <Spinner className="mx-auto" /> : empty ?? m.noData}</TableCell></TableRow>
            ) : (
              list.slice(current * pageSize, (current + 1) * pageSize).map((row) => (
                <TableRow key={rowKey(row)}>{columns.map((c) => <TableCell key={c.key}>{c.render ? c.render(row) : String(row[c.key] ?? "")}</TableCell>)}</TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
        <span className="mr-auto">{m.rows(list.length)}</span>
        <span>{m.pageOf(current + 1, pages)}</span>
        <Button variant="outline" size="icon-sm" aria-label={m.previousPage} disabled={current === 0} onClick={() => setPage(current - 1)}><ChevronLeftIcon /></Button>
        <Button variant="outline" size="icon-sm" aria-label={m.nextPage} disabled={current >= pages - 1} onClick={() => setPage(current + 1)}><ChevronRightIcon /></Button>
      </div>
    </div>
  )
}
