"use client"

import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import { CheckIcon, MaximizeIcon, MinimizeIcon, PauseIcon, PictureInPicture2Icon, PlayIcon, RepeatIcon, Volume2Icon, VolumeXIcon } from "lucide-react"
import { formatTime } from "./audio-player.tsx"
import { cn } from "./cn.ts"
import { Spinner } from "./spinner.tsx"

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2]
const BUTTON = "grid h-9 min-w-9 shrink-0 place-items-center rounded-full outline-none transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white [&_svg]:size-4.5"

/**
 * Trình phát video theo kiểu Kami Video: điều khiển nằm đè lên đáy hình, tự ẩn khi đang phát.
 * Phím: Space/K phát, ←→ tua 5 giây, J/L tua 10 giây, M tắt tiếng, F toàn màn hình.
 */
export function VideoPlayer({ src, poster, label = "Video", className, children }: {
  src: string
  poster?: string
  label?: string
  className?: string
  /** Thẻ <track> phụ đề. */
  children?: ReactNode
}) {
  const m = useMessages()
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [state, setState] = useState({ paused: true, muted: false, time: 0, duration: 0 })
  const [waiting, setWaiting] = useState(false)
  const [failed, setFailed] = useState(false)
  const [awake, setAwake] = useState(false)
  const [focused, setFocused] = useState(false)
  const [rate, setRate] = useState(1)
  const [loop, setLoop] = useState(false)
  const [menu, setMenu] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [canPip, setCanPip] = useState(false)

  const sync = () => {
    const v = video.current
    if (v) setState({ paused: v.paused, muted: v.muted, time: v.currentTime, duration: Number.isFinite(v.duration) ? v.duration : 0 })
  }
  useEffect(() => {
    setFailed(false)
    sync()
  }, [src])
  useEffect(() => {
    setCanPip(Boolean(document.pictureInPictureEnabled))
    const onChange = () => setFullscreen(document.fullscreenElement === stage.current)
    document.addEventListener("fullscreenchange", onChange)
    return () => { document.removeEventListener("fullscreenchange", onChange); clearTimeout(timer.current) }
  }, [])
  useEffect(() => {
    if (video.current) video.current.playbackRate = rate
  }, [rate, src])

  const wake = (hold = false) => {
    clearTimeout(timer.current)
    setAwake(true)
    if (!hold) timer.current = setTimeout(() => setAwake(false), 2500)
  }
  const toggle = () => {
    const v = video.current
    if (v) void (v.paused ? v.play().catch(() => {}) : v.pause())
  }
  const seek = (seconds: number) => {
    const v = video.current
    if (v && state.duration) v.currentTime = Math.min(state.duration, Math.max(0, seconds))
  }
  const mute = () => { if (video.current) video.current.muted = !video.current.muted }
  const full = () => void (document.fullscreenElement ? document.exitFullscreen() : stage.current?.requestFullscreen())?.catch(() => {})

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const onControl = Boolean((e.target as HTMLElement).closest("button,input"))
    const key = e.key.toLowerCase()
    if (e.key === "Escape") return setMenu(false)
    if (key === "k" || (key === " " && !onControl)) toggle()
    else if (key === "j") seek(state.time - 10)
    else if (key === "l") seek(state.time + 10)
    else if (key === "arrowleft" && !onControl) seek(state.time - 5)
    else if (key === "arrowright" && !onControl) seek(state.time + 5)
    else if (key === "m") mute()
    else if (key === "f") full()
    else return
    e.preventDefault()
    wake()
  }

  const visible = awake || focused || menu || (state.paused && state.time > 0)
  const percent = state.duration ? Math.min(100, (state.time / state.duration) * 100) : 0

  return (
    <div
      ref={stage}
      tabIndex={0}
      role="group"
      aria-label={label}
      onKeyDown={onKeyDown}
      onPointerMove={(e: PointerEvent) => wake(Boolean((e.target as Element).closest("[data-controls]")))}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") { clearTimeout(timer.current); setAwake(false); setMenu(false) } }}
      onFocus={(e) => { if ((e.target as Element).matches(":focus-visible")) setFocused(true) }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) { setFocused(false); setMenu(false) } }}
      className={cn("focus-ring relative aspect-video w-full overflow-hidden rounded-3xl bg-black text-white [&:fullscreen]:rounded-none", !state.paused && !visible && "cursor-none", className)}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        loop={loop}
        playsInline
        preload="metadata"
        aria-label={label}
        className="absolute inset-0 size-full object-contain"
        onClick={toggle}
        onDoubleClick={full}
        onPlay={(e) => { document.querySelectorAll("video").forEach((other) => other !== e.currentTarget && other.pause()); sync(); wake() }}
        onPause={() => { setWaiting(false); sync() }}
        onTimeUpdate={sync}
        onDurationChange={sync}
        onLoadedMetadata={sync}
        onVolumeChange={sync}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onCanPlay={() => setWaiting(false)}
        onError={() => setFailed(true)}
      >
        {children}
      </video>

      {failed && <p role="alert" className="absolute inset-0 grid place-items-center bg-black p-6 text-center text-white/70">{m.videoError}</p>}
      {!failed && state.paused && (
        <button type="button" aria-label={m.playVideo} onClick={toggle} className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-black/60 backdrop-blur-sm transition-transform hover:scale-105">
          <PlayIcon className="ml-1 size-7 fill-current" />
        </button>
      )}
      {!failed && waiting && !state.paused && <Spinner className="pointer-events-none absolute inset-0 m-auto size-9" />}

      {!failed && (
        <div className={cn("pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 via-black/30 to-transparent px-3 pt-12 pb-2 transition-opacity duration-200", visible ? "opacity-100" : "opacity-0")}>
          <div data-controls className={cn("text-xs tabular-nums", visible && "pointer-events-auto")}>
            <div className="group/seek relative flex h-4 items-center">
              <div className="relative h-1 w-full rounded-full bg-white/30 transition-[height] group-hover/seek:h-1.5">
                <div className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${percent}%` }} />
                <span aria-hidden="true" className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-0 group-focus-within/seek:opacity-100 group-hover/seek:opacity-100" style={{ left: `${percent}%` }} />
              </div>
              <input type="range" aria-label={m.seekVideo} min={0} max={state.duration || 1} step={0.05} value={Math.min(state.time, state.duration || 1)} onChange={(e) => seek(Number(e.target.value))} className="absolute inset-0 size-full cursor-pointer opacity-0" />
            </div>
            <div className="flex items-center gap-0.5">
              <button type="button" className={BUTTON} aria-label={state.paused ? m.play : m.pause} onClick={toggle}>{state.paused ? <PlayIcon /> : <PauseIcon />}</button>
              <button type="button" className={BUTTON} aria-label={state.muted ? m.unmute : m.mute} onClick={mute}>{state.muted ? <VolumeXIcon /> : <Volume2Icon />}</button>
              <span className="mr-auto ml-1.5">{formatTime(state.time)} / {formatTime(state.duration)}</span>
              <div className="relative">
                {/* Menu vẽ ngay trong khung, không dùng portal, để còn thấy khi toàn màn hình. */}
                <button type="button" className={cn(BUTTON, "px-2 font-medium", menu && "bg-white/20")} aria-label={m.speed(rate)} aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{rate}×</button>
                {menu && (
                  <div role="menu" aria-label={m.playbackSpeed} className="absolute right-0 bottom-full mb-2 min-w-32 rounded-2xl bg-black/85 p-1 backdrop-blur-md">
                    {RATES.map((value) => (
                      <button key={value} type="button" role="menuitemradio" aria-checked={value === rate} onClick={() => { setRate(value); setMenu(false) }} className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1 text-left hover:bg-white/15">
                        <CheckIcon className={cn("size-3.5", value !== rate && "opacity-0")} />{value === 1 ? m.normalSpeed : `${value}×`}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button type="button" className={cn(BUTTON, loop && "bg-white/20")} aria-label={m.loop} aria-pressed={loop} onClick={() => setLoop(!loop)}><RepeatIcon /></button>
              {canPip && <button type="button" className={BUTTON} aria-label={m.pip} onClick={() => void video.current?.requestPictureInPicture().catch(() => {})}><PictureInPicture2Icon /></button>}
              <button type="button" className={BUTTON} aria-label={m.fullscreen} onClick={full}>{fullscreen ? <MinimizeIcon /> : <MaximizeIcon />}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
