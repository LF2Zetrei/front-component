"use client"
import { useVideo } from "@/context/VideoContext"
import { useLanguage } from "@/context/LanguageContext"
import { Button, ButtonSize, ButtonVariant } from "@/components/buttons/Button"

export type VideoPlayPauseProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export const VideoPlayPause = ({
  variant = 'primary',
  size = 'md',
  className,
}: VideoPlayPauseProps) => {
  const { isPlaying, togglePlay } = useVideo()
  const { ns } = useLanguage()
  const t = ns('video')

  return (
    <Button
      variant={variant}
      size={size}
      icon={isPlaying ? 'Pause' : 'Play'}
      onClick={togglePlay}
      aria-label={isPlaying ? t.pause : t.play}
      className={className}
    />
  )
}
