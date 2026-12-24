"use client"

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  )
}

// Co giãn bằng hàng grid 0fr → 1fr, không đo chiều cao (vùng bấm nới rộng của Switch làm số đo bị dư).
// `className` nằm ở div trong cùng: padding đặt ở khung đang co thì chiều cao không về 0 được.
function CollapsibleContent({ className, children, ...props }: Omit<CollapsiblePrimitive.Panel.Props, "className"> & { className?: string }) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-200 ease-out data-ending-style:grid-rows-[0fr] data-starting-style:grid-rows-[0fr] motion-reduce:transition-none"
      {...props}
    >
      {/* clip-margin chừa chỗ cho viền focus của nút, ô nhập nằm sát mép. */}
      <div className="min-h-0 overflow-clip [overflow-clip-margin:4px]">
        <div className={className}>{children}</div>
      </div>
    </CollapsiblePrimitive.Panel>
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
