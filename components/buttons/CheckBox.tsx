// components/ui/Checkbox.tsx
"use client"
import { CSSProperties, ReactNode } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toBorderCSS, toTextCSS, withAlpha, SolidColor } from "@/lib/colors"

export type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: ReactNode
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

export const Checkbox = ({ checked, onChange, label, disabled = false, className, style }: CheckboxProps) => {
  const { theme } = useTheme()

  return (
    <label
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 9,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0, margin: 0 }}
      />
      <span
        aria-hidden="true"
        style={{
          width: 18,
          height: 18,
          borderRadius: 5,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: checked ? toCSS(theme.components.checkbox.primary) : 'transparent',
          ...toBorderCSS(checked ? theme.components.checkbox.primary : theme.components.checkbox.border),
          borderWidth: 1.5,
          borderStyle: 'solid',
          transition: 'background 0.12s ease, border-color 0.12s ease',
        }}
      >
        {checked && (
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7L5.5 10L11.5 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label && <span style={{ fontSize: 13, ...toTextCSS(theme.components.checkbox.text) }}>{label}</span>}
    </label>
  )
}