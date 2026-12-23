"use client"

import { useMessages } from "./i18n.tsx"
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxValue, useComboboxAnchor } from "./combobox.tsx"

/** Chọn nhiều mục, có tìm kiếm. */
export function MultiSelect({ options, value, onChange, placeholder, ariaLabel, className }: {
  options: readonly string[]
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  ariaLabel: string
  className?: string
}) {
  const m = useMessages()
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple items={options as string[]} value={value} onValueChange={(v) => onChange(v as string[])}>
      <ComboboxChips ref={anchor} className={className}>
        <ComboboxValue>
          {(selected: string[]) => (
            <>
              {selected.map((item) => <ComboboxChip key={item}>{item}</ComboboxChip>)}
              <ComboboxChipsInput aria-label={ariaLabel} placeholder={selected.length ? "" : placeholder ?? m.select} />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>{m.noResults}</ComboboxEmpty>
        <ComboboxList>{(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
