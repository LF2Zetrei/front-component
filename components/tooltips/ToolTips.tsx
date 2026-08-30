// components/ui/Tooltip.tsx
"use client"
import { CSSProperties, ReactNode, useRef, useState } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toTextCSS } from "@/lib/colors"

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

export type TooltipProps = {
  content: ReactNode
  children: ReactNode
  position?: TooltipPosition
  // Délai avant apparition — évite un flash de tooltip quand la souris
  // ne fait que passer rapidement sur l'élément.
  delay?: number
  className?: string
  style?: CSSProperties
}

const POSITION_STYLE: Record<TooltipPosition, CSSProperties> = {
  top:    { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8 },
  bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 8 },
  left:   { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: 8 },
  right:  { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: 8 },
}

// Tooltip est volontairement indépendant de Dropdown : le déclenchement
// au survol (+ focus clavier, pour l'accessibilité) est un mécanisme
// différent du clic, et les mélanger sous une seule API aurait obligé
// Dropdown à porter une logique de hover qu'il n'a pas besoin de
// connaître pour son propre usage (menus, panneaux qui restent ouverts).
export const Tooltip = ({
  content,
  children,
  position = 'top',
  delay = 300,
  className,
  style,
}: TooltipProps) => {
  const { theme } = useTheme()
  const [isVisible, setIsVisible] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const show = () => {
    timeoutRef.current = setTimeout(() => setIsVisible(true), delay)
  }
  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsVisible(false)
  }

  return (
    <span
      className={className}
      style={{ position: 'relative', display: 'inline-block', ...style }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <span
        role="tooltip"
        style={{
          position: 'absolute',
          ...POSITION_STYLE[position],
          padding: '6px 10px',
          borderRadius: 8,
          background: toCSS(theme.surfaceAlt),
          ...toTextCSS(theme.text),
          fontSize: 12,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.12s ease',
          zIndex: 40,
          boxShadow: '0 4px 16px rgba(0,0,0,.25)',
        }}
      >
        {content}
      </span>
    </span>
  )
}