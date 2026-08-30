// components/video/VideoSpeed.tsx
"use client"
import { useState, useRef, useEffect } from "react"
import { useVideo } from "@/context/VideoContext"
import { useTheme } from "@/context/ThemeContext"
import { useLanguage } from "@/context/LanguageContext"
import { toCSS, toBorderCSS, toTextCSS } from "@/lib/colors"

export type VideoSpeedProps = {
  speeds?: number[]
  className?: string
}

export const VideoSpeed = ({
  speeds = [0.5, 0.75, 1, 1.25, 1.5, 2],
  className,
}: VideoSpeedProps) => {
  const { playbackRate, setPlaybackRate } = useVideo()
  const { theme } = useTheme()
  const { ns } = useLanguage()
  const t = ns('video')

  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Ferme le menu si on clique en dehors
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={wrapperRef} style={{ position: 'relative' }} className={className}>
      <button
        onClick={() => setIsOpen(o => !o)}
        aria-label={t.speed}
        style={{
          padding: '6px 12px',
          borderRadius: 8,
          border: 'none',
          background: toCSS(theme.surfaceAlt),
          ...toTextCSS(theme.text),
          fontSize: 13,
          fontFamily: 'ui-monospace, monospace',
          cursor: 'pointer',
        }}
      >
        {playbackRate}x
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: 0,
            marginBottom: 6,
            background: toCSS(theme.surface),
            ...toBorderCSS(theme.border),
            borderWidth: 1,
            borderStyle: 'solid',
            borderRadius: 10,
            overflow: 'hidden',
            minWidth: 70,
            boxShadow: '0 4px 16px rgba(0,0,0,.25)',
            zIndex: 20,
          }}
        >
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => {
                setPlaybackRate(s)
                setIsOpen(false)
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: '8px 14px',
                border: 'none',
                background: s === playbackRate ? toCSS(theme.surfaceAlt) : 'transparent',
                ...toTextCSS(theme.text),
                fontSize: 13,
                fontFamily: 'ui-monospace, monospace',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              {s}x
            </button>
          ))}
        </div>
      )}
    </div>
  )
}