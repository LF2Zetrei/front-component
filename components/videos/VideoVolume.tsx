"use client"
import { useVideo } from "@/context/VideoContext"
import { useTheme } from "@/context/ThemeContext"
import { useLanguage } from "@/context/LanguageContext"
import { toCSS } from "@/lib/colors"

export type VideoVolumeProps = {
  width?: number | string
}

export const VideoVolume = ({ width = 100 }: VideoVolumeProps) => {
  const { volume, setVolume } = useVideo()
  const { theme } = useTheme()
  const { ns } = useLanguage()
  const t = ns('video')

  return (
    <input
      type="range"
      min={0}
      max={1}
      step={0.01}
      value={volume}
      aria-label={t.volume}
      onChange={e => setVolume(+e.target.value)}
      style={{
        accentColor: toCSS(theme.primary),
        cursor: 'pointer',
        width,
      }}
    />
  )
}
