// components/video/VideoFullscreen.tsx
"use client"
import { useVideo } from "@/context/VideoContext"
import { useLanguage } from "@/context/LanguageContext"
import { Button, ButtonSize, ButtonVariant } from "@/components/buttons/Button"

export type VideoFullscreenProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export const VideoFullscreen = ({
  variant = 'ghost',
  size = 'md',
  className,
}: VideoFullscreenProps) => {
  const { isFullscreen, toggleFullscreen } = useVideo()
  const { ns } = useLanguage()
  const t = ns('video')

  return (
    <Button
      variant={variant}
      size={size}
      icon={isFullscreen ? 'Minimize' : 'Maximize'}
      onClick={toggleFullscreen}
      aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
      className={className}
    />
  )
}