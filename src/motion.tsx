"use client"

/* Hiệu ứng thuần CSS và React, không cần thư viện animation. Tất cả đứng yên khi người dùng bật giảm chuyển động. */
import { useMessages } from "./i18n.tsx"
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "./cn.ts"

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches

/** true kể từ lần đầu phần tử lọt vào màn hình. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect() }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, inView] as const
}

/** Vệt sáng màu brand quét qua chữ. Dùng cho trạng thái "đang nghĩ", "đang tạo". */
export function ShimmerText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("kami-shimmer", className)}>{children}</span>
}

/** Lần lượt đổi câu, kèm vệt sáng. */
export function TextLoop({ messages, interval = 2000, className }: { messages: readonly string[]; interval?: number; className?: string }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (messages.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % messages.length), interval)
    return () => clearInterval(id)
  }, [messages.length, interval])
  return <span role="status" className={cn("kami-shimmer", className)}>{messages[index % messages.length]}</span>
}

/** Đếm từ 0 lên `value` khi cuộn tới. Trình đọc màn hình chỉ đọc giá trị cuối. */
export function NumberTicker({ value, duration = 1600, format, className }: { value: number; duration?: number; format?: (n: number) => string; className?: string }) {
  const m = useMessages()
  const show = format ?? ((n: number) => n.toLocaleString(m.tag))
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reducedMotion()) return setCurrent(value)
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max((now - start) / duration, 0), 1)
      setCurrent(Math.round(value * (1 - 2 ** (-10 * t) * (t < 1 ? 1 : 0))))
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, value, duration])
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span className="sr-only">{show(value)}</span>
      <span aria-hidden>{show(current)}</span>
    </span>
  )
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"

/** Chữ giải mã dần từ trái sang phải. */
export function DecodeText({ text, duration = 1400, className }: { text: string; duration?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [output, setOutput] = useState(text)
  useEffect(() => {
    if (!inView || reducedMotion()) return setOutput(text)
    const chars = Array.from(text) // theo code point, không cắt đôi emoji
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / duration, 1)
      const done = Math.floor(t * chars.length)
      setOutput(chars.map((c, i) => (i < done || /\s/.test(c) ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""))
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, text, duration])
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{output}</span>
    </span>
  )
}

/** Trượt lên và rõ dần khi cuộn tới. `delay` (ms) để các khối vào nối nhau. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("transition-[opacity,translate] duration-700 ease-out focus-within:translate-y-0 focus-within:opacity-100 motion-reduce:transition-none", !inView && "motion-safe:translate-y-6 motion-safe:opacity-0", className)}
    >
      {children}
    </div>
  )
}

/** Vệt sáng chạy quanh viền. Đặt trong phần tử `relative` có bo góc. */
export function ShineBorder({ duration = 8, width = 1.5, className }: { duration?: number; width?: number; className?: string }) {
  return <span aria-hidden className={cn("kami-shine", className)} style={{ padding: width, animationDuration: `${duration}s` }} />
}

/** Dải nội dung trượt ngang liên tục, dừng khi rê chuột hoặc focus. */
export function Marquee({ children, duration = 30, className }: { children: ReactNode; duration?: number; className?: string }) {
  return (
    <div className={cn("kami-marquee", className)} style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
      <div>{children}</div>
      <div aria-hidden inert>{children}</div>
    </div>
  )
}

/** Sóng âm để trang trí cho màn hình nhạc, ghi âm. */
export function SoundWave({ bars = 32, playing = true, className }: { bars?: number; playing?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-12 items-center justify-center gap-1", className)}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="kami-bar w-full max-w-1.5 rounded-full bg-brand"
          style={{
            height: `${(0.2 + 0.8 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21))) * 100}%`,
            animationDelay: `${-(i % 11) * 0.17}s`,
            animationDuration: `${0.9 + (i % 5) * 0.18}s`,
            animationPlayState: playing ? "running" : "paused",
          }}
        />
      ))}
    </div>
  )
}
