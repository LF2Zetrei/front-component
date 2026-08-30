// components/ui/Toggle.tsx
"use client"
import { CSSProperties } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, withAlpha, SolidColor } from "@/lib/colors"

export type ToggleSize = 'sm' | 'md'

export type ToggleProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  size?: ToggleSize
  disabled?: boolean
  // Accessibilité — obligatoire en pratique puisque le toggle n'a pas
  // de label visible par défaut (ex: une ligne de table "actif/inactif").
  'aria-label'?: string
  className?: string
  style?: CSSProperties
}

const DIMENSIONS: Record<ToggleSize, { w: number; h: number; knob: number }> = {
  sm: { w: 32, h: 18, knob: 14 },
  md: { w: 40, h: 22, knob: 18 },
}

export const Toggle = ({
  checked,
  onChange,
  size = 'md',
  disabled = false,
  className,
  style,
  ...rest
}: ToggleProps) => {
  const { theme } = useTheme()
  const { w, h, knob } = DIMENSIONS[size]
  const padding = (h - knob) / 2

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={className}
      style={{
        position: 'relative',
        width: w,
        height: h,
        borderRadius: 99,
        border: 'none',
        padding: 0,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        background: checked
          ? toCSS(theme.primary)
          : withAlpha(theme.textMuted as SolidColor, 0.25),
        transition: 'background 0.15s ease',
        flexShrink: 0,
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: 'absolute',
          top: padding,
          left: checked ? w - knob - padding : padding,
          width: knob,
          height: knob,
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,.3)',
          transition: 'left 0.15s ease',
        }}
      />
    </button>
  )
}