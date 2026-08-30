"use client"
import { useVideo } from "@/context/VideoContext"
import { useLanguage } from "@/context/LanguageContext"
import { Button, ButtonSize, ButtonVariant } from "@/components/buttons/Button"
 
export type VideoNextProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}
 
export const VideoNext = ({
  variant = 'ghost',
  size = 'md',
  className,
}: VideoNextProps) => {
  const { next, currentIndex, playlist } = useVideo()
  const { ns } = useLanguage()
  const t = ns('video')
 
  const isLast = currentIndex >= playlist.length - 1
 
  return (
    <Button
      variant={variant}
      size={size}
      icon="SkipForward"
      onClick={next}
      disabled={isLast}
      aria-label={t.next}
      className={className}
    />
  )
}
