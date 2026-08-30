// components/ui/Tabs.tsx
"use client"
import { CSSProperties, ReactNode, useState } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toTextCSS, withAlpha, SolidColor } from "@/lib/colors"

export type TabItem = {
  value: string
  label: ReactNode
  content: ReactNode
  disabled?: boolean
}

export type TabsProps = {
  items: TabItem[]
  // Non-contrôlé par défaut (defaultValue), contrôlable via value +
  // onChange — même convention que Dropdown/Modal pour rester cohérent
  // à travers tout le design system plutôt que d'inventer une nouvelle
  // API par composant.
  defaultValue?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  style?: CSSProperties
}

export const Tabs = ({
  items,
  defaultValue,
  value: controlledValue,
  onChange,
  className,
  style,
}: TabsProps) => {
  const { theme } = useTheme()
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value)
  const isControlled = controlledValue !== undefined
  const activeValue = isControlled ? controlledValue : internalValue

  const setValue = (v: string) => {
    if (!isControlled) setInternalValue(v)
    onChange?.(v)
  }

  const activeItem = items.find((i) => i.value === activeValue)

  return (
    <div className={className} style={style}>
      <div
        role="tablist"
        style={{
          display: 'flex',
          gap: 4,
          borderBottom: `1px solid ${toCSS(theme.border)}`,
        }}
      >
        {items.map((item) => {
          const isActive = item.value === activeValue
          return (
            <button
              key={item.value}
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              onClick={() => !item.disabled && setValue(item.value)}
              style={{
                padding: '10px 16px',
                border: 'none',
                borderBottom: `2px solid ${isActive ? toCSS(theme.primary) : 'transparent'}`,
                marginBottom: -1,
                background: 'transparent',
                fontSize: 13,
                fontWeight: 500,
                cursor: item.disabled ? 'not-allowed' : 'pointer',
                opacity: item.disabled ? 0.4 : 1,
                transition: 'border-color 0.15s ease, color 0.15s ease',
                ...toTextCSS(isActive ? theme.primary : theme.textMuted),
              }}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div style={{ paddingTop: 18 }}>
        {activeItem?.content}
      </div>
    </div>
  )
}