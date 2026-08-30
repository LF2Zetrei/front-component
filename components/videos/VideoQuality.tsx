// components/video/VideoQuality.tsx
"use client"
import { useState, useRef, useEffect } from "react"
import { useVideo } from "@/context/VideoContext"
import { useTheme } from "@/context/ThemeContext"
import { useLanguage } from "@/context/LanguageContext"
import { toCSS, toBorderCSS, toTextCSS } from "@/lib/colors"

export type VideoQualityProps = {
  className?: string
}

export const VideoQuality = ({ className }: VideoQualityProps) => {
  const { currentQuality, availableQualities, setQuality } = useVideo()
  const { theme } = useTheme()
  const { ns } = useLanguage()
  const t = ns('video')

  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Rien à choisir si la vidéo n'a qu'une seule source.
  if (availableQualities.length === 0) return null

  return (
    <div ref={wrapperRef} style={{ position: 'relative' }} className={className}>
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={t.quality}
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
        {currentQuality}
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
            minWidth: 80,
            boxShadow: '0 4px 16px rgba(0,0,0,.25)',
            zIndex: 20,
          }}
        >
          {availableQualities.map((q) => (
            <button
              key={q}
              onClick={() => {
                setQuality(q)
                setIsOpen(false)
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: '8px 14px',
                border: 'none',
                background: q === currentQuality ? toCSS(theme.surfaceAlt) : 'transparent',
                ...toTextCSS(theme.text),
                fontSize: 13,
                fontFamily: 'ui-monospace, monospace',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}