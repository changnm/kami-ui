"use client"

import { useEffect } from "react"

const SIZE = 64

/** While mounted, the browser tab shows this name and picture (cropped to a rounded square). */
export function BrandSync({ name, icon }: { name?: string; icon?: string | null }) {
  useEffect(() => {
    if (!name) return
    const before = document.title
    document.title = name
    return () => { document.title = before }
  }, [name])

  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel~="icon"]')
    if (!icon || !link) return
    const before = link.getAttribute("href")
    let stale = false
    const image = new Image()
    image.crossOrigin = "anonymous"
    image.onload = () => {
      if (stale) return
      try {
        const canvas = document.createElement("canvas")
        canvas.width = canvas.height = SIZE
        const context = canvas.getContext("2d")!
        context.roundRect(0, 0, SIZE, SIZE, SIZE * 0.24)
        context.clip()
        const side = Math.min(image.naturalWidth, image.naturalHeight) || SIZE
        context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, SIZE, SIZE)
        link.href = canvas.toDataURL("image/png")
      } catch {
        link.href = icon
      }
    }
    // A host that does not allow redrawing its picture: use it as it is.
    image.onerror = () => { if (!stale) link.href = icon }
    image.src = icon
    return () => {
      stale = true
      if (before) link.href = before
    }
  }, [icon])

  return null
}
