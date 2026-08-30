'use client'

import { useTheme } from "@/context/ThemeContext"
import { toBorderCSS, toCSS, toTextCSS } from "@/lib/colors"
import { getIcon, IconName } from "@/lib/icons"
import { Theme } from "@/types/themes"
import { CSSProperties, InputHTMLAttributes, createElement, useState } from "react"

export type InputVariant = 'default' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export type InputProps = {
    label?: string
    error?: string
    success?: boolean
    hint?: string

    variant?: 'default' | 'outlined' | 'ghost'
    size?: 'sm'| 'md' | 'lg'

    icon?: IconName
    iconRight?: IconName

    isPassword?: boolean
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>

const ICON_LEFT = 10  // px between border and icon container

const sizeStyles: Record<InputSize, { padH: number; padV: number; fontSize: number; iconContainerSize: number; iconSize: number }> = {
  sm: { padH: 14, padV: 6,  fontSize: 11, iconContainerSize: 20, iconSize: 14 },
  md: { padH: 18, padV: 9,  fontSize: 13, iconContainerSize: 24, iconSize: 16 },
  lg: { padH: 24, padV: 11, fontSize: 14, iconContainerSize: 28, iconSize: 18 },
}

// gap between icon right edge and text = ICON_LEFT + iconContainerSize + 6px
function iconPadH(size: InputSize) {
  return ICON_LEFT + sizeStyles[size].iconContainerSize + 6
}

type CSSPropertiesWithVars = CSSProperties & {
  [key: `--${string}`]: string | number
}

function getVariantStyle(variant: InputVariant, theme: Theme): CSSPropertiesWithVars {
    switch (variant) {
        case 'default':
        return {
            '--input-bg': toCSS(theme.surface),
            '--input-border': toCSS(theme.border),
            ...toTextCSS(theme.text),
            borderWidth: 1,
            borderStyle: 'solid',
            ...toBorderCSS(theme.border),
        }
        case 'outlined':
        return {
            '--input-bg': 'transparent',
            ...toTextCSS(theme.text),
            ...toBorderCSS(theme.primary),
            borderWidth: 1.5,
            borderStyle: 'solid',
        }
        case 'ghost':
        return {
            '--input-bg': 'transparent',
            ...toTextCSS(theme.text),
            border: 'none',
        }
    }
}

export const Input = ({
  label,
  error,
  success,
  hint,
  variant = 'default',
  size = 'md',
  icon,
  iconRight,
  isPassword = false,
  className,
  style,
  disabled,
  ...rest
}: InputProps) => {
  const { theme } = useTheme()
  
  const [showPassword, setShowPassword] = useState(false)

  const LeftIcon = icon ? getIcon(icon) : null

  const effectiveIconRight = isPassword
    ? (showPassword ? 'EyeOff' : 'Eye')
    : iconRight
  const EffectiveRightIcon = effectiveIconRight ? getIcon(effectiveIconRight) : null

  const effectiveType = isPassword
    ? (showPassword ? 'text' : 'password')
    : rest.type ?? 'text'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 500, color: toCSS(theme.text) }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {LeftIcon && (
          <div style={{
            position: 'absolute', left: ICON_LEFT, top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: sizeStyles[size].iconContainerSize,
            height: sizeStyles[size].iconContainerSize,
          }}>
            {createElement(LeftIcon, { size: sizeStyles[size].iconSize })}
          </div>
        )}
        <input
          {...rest}
          type={effectiveType}
          disabled={disabled}
          className={`catbut-input ${className ?? ''}`}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            fontSize: sizeStyles[size].fontSize,
            paddingTop:    sizeStyles[size].padV,
            paddingBottom: sizeStyles[size].padV,
            paddingLeft:   icon ? iconPadH(size) : sizeStyles[size].padH,
            paddingRight:  (effectiveIconRight || isPassword) ? iconPadH(size) : sizeStyles[size].padH,
            ...getVariantStyle(variant, theme) as CSSProperties,
            ...(error   ? { borderColor: toCSS(theme.danger),  borderWidth: 1.5, borderStyle: 'solid' } : {}),
            ...(success ? { borderColor: toCSS(theme.success), borderWidth: 1.5, borderStyle: 'solid' } : {}),
            ...style,
          }}
        />
        {EffectiveRightIcon && (
          <div style={{
            position: 'absolute', right: ICON_LEFT, top: '50%',
            transform: 'translateY(-50%)',
            cursor: isPassword ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: sizeStyles[size].iconContainerSize,
            height: sizeStyles[size].iconContainerSize,
          }}
            onClick={isPassword ? () => setShowPassword(s => !s) : undefined}
          >
            {createElement(EffectiveRightIcon, { size: sizeStyles[size].iconSize })}
          </div>
        )}
      </div>
      {error   && <span style={{ fontSize: 12, color: toCSS(theme.danger) }}>{error}</span>}
      {!error && hint && <span style={{ fontSize: 12, color: toCSS(theme.textMuted) }}>{hint}</span>}
    </div>
  )
}