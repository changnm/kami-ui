"use client"

import { useMessages } from "./i18n.tsx"
import { useState } from "react"
import Cropper, { type Area } from "react-easy-crop"
import "react-easy-crop/react-easy-crop.css"
import { Button } from "./button.tsx"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "./dialog.tsx"
import { Slider } from "./slider.tsx"

async function crop(src: string, area: Area) {
  const image = new Image()
  image.src = src
  await image.decode()
  const canvas = document.createElement("canvas")
  canvas.width = area.width
  canvas.height = area.height
  canvas.getContext("2d")!.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, area.width, area.height)
  return new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not crop the image"))), "image/png"))
}

/** Dialog cắt ảnh (avatar, ảnh bìa). Mở khi `src` có giá trị. */
export function ImageCropDialog({ src, aspect = 1, round, onCancel, onDone }: { src?: string; aspect?: number; round?: boolean; onCancel: () => void; onDone: (image: Blob) => void }) {
  const m = useMessages()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [area, setArea] = useState<Area>()
  return (
    <Dialog open={Boolean(src)} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent>
        <DialogHeader><DialogTitle>{m.cropTitle}</DialogTitle></DialogHeader>
        <div className="relative h-72 overflow-hidden rounded-2xl bg-muted">
          {src && <Cropper image={src} crop={position} zoom={zoom} aspect={aspect} cropShape={round ? "round" : "rect"} onCropChange={setPosition} onZoomChange={setZoom} onCropComplete={(_, pixels) => setArea(pixels)} />}
        </div>
        <Slider aria-label={m.zoomIn} value={[zoom]} min={1} max={3} step={0.01} onValueChange={(v) => setZoom(Array.isArray(v) ? v[0] : (v as number))} />
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>{m.cancel}</Button>
          <Button disabled={!area} onClick={async () => { if (src && area) onDone(await crop(src, area)) }}>{m.cropUse}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
