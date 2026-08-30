// components/video/VideoProgressBar.tsx
"use client"

import { useTheme } from "@/context/ThemeContext"
import { useVideo } from "@/context/VideoContext"
import { toCSS } from "@/lib/colors"
import { useLanguage } from "@/context/LanguageContext"
import { useRef } from "react"

export const VideoProgressBar = () => {
  const { currentTime, duration, seek } = useVideo()
  const { theme } = useTheme()
  const { ns } = useLanguage()
  const t = ns('video')
  const barRef = useRef<HTMLDivElement>(null)

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!barRef.current) return
    const rect = barRef.current.getBoundingClientRect()

    const ratio = (e.clientX - rect.left) / rect.width
    const time  = ratio * duration
    seek(time)
  }

  return (
    <div
      ref={barRef}
      onClick={handleClick}
      aria-label={t.progressBar}
      role="slider"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{
        width: '100%',
        height: 4,
        background: toCSS(theme.border),
        borderRadius: 99,
        cursor: 'pointer',
        position: 'relative',
      }}
    >
      <div style={{
        width: `${progress}%`,
        height: '100%',
        background: toCSS(theme.primary),
        borderRadius: 99,
        transition: 'width 0.1s linear',
      }} />
    </div>
  )
}