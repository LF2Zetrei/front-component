// components/ui/Skeleton.tsx
"use client"
import { CSSProperties } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, withAlpha, SolidColor } from "@/lib/colors"

export type SkeletonProps = {
  width?: number | string
  height?: number | string
  // 'text' donne un radius léger adapté à une ligne de texte, 'circle'
  // un cercle parfait (pour préfigurer un Avatar pendant le chargement).
  shape?: 'text' | 'rect' | 'circle'
  className?: string
  style?: CSSProperties
}

export const Skeleton = ({ width = '100%', height = 16, shape = 'text', className, style }: SkeletonProps) => {
  const { theme } = useTheme()

  return (
    <div
      className={`catbut-skeleton ${className ?? ''}`}
      style={{
        width,
        height,
        borderRadius: shape === 'circle' ? '50%' : shape === 'text' ? 4 : 10,
        background: withAlpha(theme.components.skeleton.textMuted as SolidColor, 0.14),
        flexShrink: 0,
        ...style,
      }}
    />
  )
}