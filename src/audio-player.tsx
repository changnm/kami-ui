"use client"

import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState } from "react"
import { DownloadIcon, PauseIcon, PlayIcon, RotateCcwIcon, RotateCwIcon, TriangleAlertIcon, Volume2Icon, VolumeXIcon } from "lucide-react"
import { Button, buttonVariants } from "./button.tsx"
import { cn } from "./cn.ts"
import { Spinner } from "./spinner.tsx"
import { Waveform } from "./waveform.tsx"

export const formatTime = (seconds: number) =>
  Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}` : "0:00"

// Mỗi lúc chỉ một bài phát.
let playing: HTMLAudioElement | null = null

/**
 * Trình phát theo kiểu Kami Music. `panel`: dạng sóng, nút lùi/phát/tới ở giữa.
 * `compact`: một hàng, dùng trong danh sách hoặc tin nhắn.
 */
export function AudioPlayer({ src, title, subtitle, downloadable, variant = "panel", className }: {
  src: string
  title?: string
  subtitle?: string
  downloadable?: boolean
  variant?: "panel" | "compact"
  className?: string
}) {
  const m = useMessages()
  const audio = useRef<HTMLAudioElement>(null)
  const [status, setStatus] = useState<"paused" | "loading" | "playing" | "error">("paused")
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const element = audio.current
    // Metadata có thể đã tải xong trước khi React gắn sự kiện.
    if (element && Number.isFinite(element.duration)) setDuration(element.duration)
    return () => { element?.pause(); if (playing === element) playing = null }
  }, [src])

  const toggle = () => {
    const element = audio.current
    if (!element) return
    if (status === "playing" || status === "loading") return element.pause()
    if (playing && playing !== element) playing.pause()
    playing = element
    setStatus("loading")
    element.play().catch(() => setStatus((s) => (s === "loading" ? "error" : s)))
  }
  const seekTo = (seconds: number) => {
    const element = audio.current
    if (!element || !duration) return
    element.currentTime = Math.min(duration, Math.max(0, seconds))
    setTime(element.currentTime)
  }

  const compact = variant === "compact"
  const failed = status === "error"
  const label = failed ? m.retry : status === "playing" ? m.pause : m.play
  const play = (
    <Button size={compact ? "icon" : "icon-lg"} aria-label={label} onClick={toggle} className={cn("shrink-0 rounded-full shadow-[0_8px_20px_-8px] shadow-brand/70 active:scale-95", !compact && "size-12")}>
      {failed ? <TriangleAlertIcon /> : status === "loading" ? <Spinner /> : status === "playing" ? <PauseIcon className="fill-current" /> : <PlayIcon className="translate-x-px fill-current" />}
    </Button>
  )
  const wave = (
    <Waveform seed={title ?? src} label={m.seek} disabled={!duration} count={compact ? 40 : 56} className={compact ? "h-8" : "h-16"} progress={duration ? time / duration : 0} onSeek={(ratio) => seekTo(ratio * duration)} />
  )
  const element = (
    <audio
      ref={audio}
      src={src}
      preload="metadata"
      muted={muted}
      onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
      onDurationChange={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
      onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
      onPlaying={() => setStatus("playing")}
      onPause={() => setStatus((s) => (s === "error" ? s : "paused"))}
      onEnded={() => { setStatus("paused"); setTime(0) }}
      onError={() => setStatus("error")}
    />
  )
  const clock = <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">{formatTime(time)} / {formatTime(duration)}</span>

  if (compact) {
    return (
      <div className={cn("flex w-full items-center gap-3 rounded-full border bg-card py-2 pr-4 pl-2", className)}>
        {element}
        {play}
        <div className="min-w-0 flex-1">{failed ? <p role="alert" className="text-destructive">{m.audioError}</p> : wave}</div>
        {clock}
      </div>
    )
  }

  return (
    <div className={cn("flex w-full flex-col gap-3 rounded-3xl border bg-card p-4", className)}>
      {element}
      {(title || downloadable) && (
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            {title && <p className="truncate text-base font-semibold">{title}</p>}
            {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {downloadable && <a href={src} download aria-label={m.download} className={buttonVariants({ variant: "ghost", size: "icon-sm" })}><DownloadIcon /></a>}
        </div>
      )}
      {failed ? <p role="alert" className="py-5 text-center text-destructive">{m.audioError}</p> : wave}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        {clock}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label={m.back10} disabled={!duration} onClick={() => seekTo(time - 10)}><RotateCcwIcon /></Button>
          {play}
          <Button variant="ghost" size="icon" aria-label={m.forward10} disabled={!duration} onClick={() => seekTo(time + 10)}><RotateCwIcon /></Button>
        </div>
        <Button variant="ghost" size="icon" className="justify-self-end" aria-label={muted ? m.unmute : m.mute} onClick={() => setMuted(!muted)}>{muted ? <VolumeXIcon /> : <Volume2Icon />}</Button>
      </div>
    </div>
  )
}
