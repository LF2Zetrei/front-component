"use client"
import { useVideo } from "@/context/VideoContext"
import { useLanguage } from "@/context/LanguageContext"
import { Button, ButtonSize, ButtonVariant } from "@/components/buttons/Button"

export type VideoMuteProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export const VideoMute = ({
  variant = 'primary',
  size = 'md',
  className,
}: VideoMuteProps) => {
  const { isMuted, toggleMute } = useVideo()
  const { ns } = useLanguage()
  const t = ns('video')

  return (
    <Button
      variant={variant}
      size={size}
      icon={isMuted ? 'VolumeOff' : 'Volume2'}
      onClick={toggleMute}
      aria-label={isMuted ? t.unmute : t.mute}
      className={className}
    />
  )
}
