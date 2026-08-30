// components/video/VideoPrev.tsx
"use client"
import { useVideo } from "@/context/VideoContext"
import { useLanguage } from "@/context/LanguageContext"
import { Button, ButtonSize, ButtonVariant } from "@/components/buttons/Button"

export type VideoPrevProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export const VideoPrev = ({
  variant = 'ghost',
  size = 'md',
  className,
}: VideoPrevProps) => {
  const { prev, currentIndex } = useVideo()
  const { ns } = useLanguage()
  const t = ns('video')

  const isFirst = currentIndex <= 0

  return (
    <Button
      variant={variant}
      size={size}
      icon="SkipBack"
      onClick={prev}
      disabled={isFirst}
      aria-label={t.prev}
      className={className}
    />
  )
}