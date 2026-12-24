"use client"

/* Kéo thả đổi thứ tự bằng dnd-kit: chuột, cảm ứng (giữ rồi kéo) và bàn phím (Space để nhấc, mũi tên để chuyển). */
import { closestCenter, DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors, type Modifier, type UniqueIdentifier } from "@dnd-kit/core"
import { horizontalListSortingStrategy, rectSortingStrategy, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { GripVerticalIcon } from "lucide-react"
import { createContext, useContext, useId, type ComponentProps, type ReactNode } from "react"
import { cn } from "./cn.ts"
import { useMessages } from "./i18n.tsx"

/** Trả về mảng mới với phần tử `from` chuyển tới `to`. */
export function moveItem<T>(items: readonly T[], from: number, to: number) {
  const next = [...items]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

const STRATEGY = { vertical: verticalListSortingStrategy, horizontal: horizontalListSortingStrategy, grid: rectSortingStrategy }
const LOCK_AXIS: Record<keyof typeof STRATEGY, Modifier[]> = {
  vertical: [({ transform }) => ({ ...transform, x: 0 })],
  horizontal: [({ transform }) => ({ ...transform, y: 0 })],
  grid: [],
}

/** Bọc ngoài danh sách (không đặt giữa `<ol>` và `<li>`, vì có chèn vùng thông báo ẩn cho trình đọc màn hình). */
export function Sortable({
  items, onReorder, orientation = "vertical", disabled, children,
}: {
  items: readonly { id: string }[]
  onReorder: (from: number, to: number) => void
  orientation?: "vertical" | "horizontal" | "grid"
  disabled?: boolean
  children: ReactNode
}) {
  const m = useMessages()
  const id = useId()
  const sensors = useSensors(
    // Phải kéo vài px mới tính, để bấm thường vẫn chọn được.
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    // Giữ một chút rồi mới kéo, để vuốt vẫn cuộn được.
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } }),
    // Chỉ Space để nhấc: Enter vẫn là bấm.
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates, keyboardCodes: { start: ["Space"], cancel: ["Escape"], end: ["Space", "Enter"] } }),
  )
  const position = (itemId: UniqueIdentifier) => items.findIndex((item) => item.id === itemId) + 1

  return (
    <DndContext
      id={id}
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={LOCK_AXIS[orientation]}
      accessibility={{
        screenReaderInstructions: { draggable: m.sortableHelp },
        announcements: {
          onDragStart: ({ active }) => m.sortablePicked(position(active.id)),
          onDragOver: ({ over }) => (over ? m.sortableMoved(position(over.id)) : undefined),
          onDragEnd: ({ over }) => (over ? m.sortableDropped(position(over.id)) : m.sortableCancelled),
          onDragCancel: () => m.sortableCancelled,
        },
      }}
      onDragEnd={({ active, over }) => {
        if (over && over.id !== active.id) onReorder(position(active.id) - 1, position(over.id) - 1)
      }}
    >
      <SortableContext items={items.map((item) => item.id)} strategy={STRATEGY[orientation]} disabled={disabled}>
        {children}
      </SortableContext>
    </DndContext>
  )
}

type Handle = Pick<ReturnType<typeof useSortable>, "attributes" | "listeners" | "setActivatorNodeRef"> & { disabled: boolean }
const HandleContext = createContext<Handle | null>(null)

/** Một phần tử kéo được. Đặt `SortableHandle` bên trong để chỉ ra chỗ nắm. */
export function SortableItem({ id, render, className, style, ...props }: useRender.ComponentProps<"li"> & { id: string }) {
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging, active } = useSortable({ id })
  const disabled = Boolean(attributes["aria-disabled"])
  const element = useRender({
    defaultTagName: "li",
    render,
    ref: setNodeRef,
    props: mergeProps<"li">(
      {
        className: cn("relative data-dragging:z-10 data-dragging:opacity-80", className as string),
        // Chỉ chuyển tiếp khi đang kéo, nếu không danh sách "trượt" thêm một lần sau khi thả.
        style: { transform: CSS.Translate.toString(transform), transition: active ? transition : undefined, ...style },
      },
      { ...props, "data-dragging": isDragging || undefined } as ComponentProps<"li">,
    ),
  })
  return <HandleContext.Provider value={{ attributes, listeners, setActivatorNodeRef, disabled }}>{element}</HandleContext.Provider>
}

/** Chỗ nắm để kéo. Mặc định là nút ⠿; dùng `render` để biến phần tử sẵn có (ảnh thu nhỏ, cả thẻ) thành chỗ nắm. */
export function SortableHandle({ render, className, ...props }: useRender.ComponentProps<"button">) {
  const m = useMessages()
  const handle = useContext(HandleContext)
  if (!handle) throw new Error("SortableHandle must be inside SortableItem")
  const { attributes, listeners, setActivatorNodeRef, disabled } = handle
  return useRender({
    defaultTagName: "button",
    render,
    ref: setActivatorNodeRef,
    props: mergeProps<"button">(
      render
        ? { className: className as string }
        : {
            type: "button",
            disabled,
            "aria-label": m.dragToReorder,
            className: cn("focus-ring cursor-grab touch-manipulation rounded-md p-1 text-muted-foreground active:cursor-grabbing disabled:cursor-default disabled:opacity-50", className as string),
            children: <GripVerticalIcon className="size-4" />,
          },
      // Khi tắt kéo thì không gắn gì, để trình đọc màn hình không đọc phần tử là "bị vô hiệu".
      (disabled ? props : mergeProps<"button">({ ...attributes, ...listeners } as ComponentProps<"button">, props)) as ComponentProps<"button">,
    ),
  })
}
