// components/ui/Textarea.tsx
"use client"
import { CSSProperties, TextareaHTMLAttributes } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toBorderCSS, toTextCSS } from "@/lib/colors"

export type TextareaVariant = 'default' | 'outlined' | 'ghost'

export type TextareaProps = {
  label?: string
  error?: string
  success?: boolean
  hint?: string
  variant?: TextareaVariant
  // Désactive le redimensionnement manuel par défaut — un champ de
  // template de commande (`"⚔️ {challenger} challenges {target}..."`)
  // dans une grille de formulaire ne doit pas pouvoir déborder du
  // layout par un drag accidentel, contrairement à un textarea libre.
  resizable?: boolean
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>

function getVariantStyle(variant: TextareaVariant, theme: ReturnType<typeof useTheme>['theme']): CSSProperties {
  switch (variant) {
    case 'default':
      return {
        background: toCSS(theme.components.textarea.surface),
        ...toBorderCSS(theme.components.textarea.border),
        borderWidth: 1,
        borderStyle: 'solid',
      }
    case 'outlined':
      return {
        background: 'transparent',
        ...toBorderCSS(theme.components.textarea.primary),
        borderWidth: 1.5,
        borderStyle: 'solid',
      }
    case 'ghost':
      return { background: 'transparent', border: 'none' }
  }
}

export const Textarea = ({
  label,
  error,
  success,
  hint,
  variant = 'default',
  resizable = false,
  className,
  style,
  rows = 4,
  ...rest
}: TextareaProps) => {
  const { theme } = useTheme()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 500, ...toTextCSS(theme.components.textarea.text) }}>{label}</label>
      )}
      <textarea
        {...rest}
        rows={rows}
        className={`catbut-input ${className ?? ''}`}
        style={{
          width: '100%',
          padding: '9px 14px',
          fontSize: 13,
          fontFamily: 'inherit',
          lineHeight: 1.5,
          borderRadius: 8,
          resize: resizable ? 'vertical' : 'none',
          boxSizing: 'border-box',
          ...getVariantStyle(variant, theme),
          ...toTextCSS(theme.components.textarea.text),
          ...(error && { borderColor: toCSS(theme.components.textarea.danger), borderWidth: 1.5, borderStyle: 'solid' }),
          ...(success && { borderColor: toCSS(theme.components.textarea.success), borderWidth: 1.5, borderStyle: 'solid' }),
          ...style,
        }}
      />
      {error && <span style={{ fontSize: 12, color: toCSS(theme.components.textarea.danger) }}>{error}</span>}
      {!error && hint && <span style={{ fontSize: 12, color: toCSS(theme.components.textarea.textMuted) }}>{hint}</span>}
    </div>
  )
}
