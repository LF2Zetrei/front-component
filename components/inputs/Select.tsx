// components/ui/Select.tsx
"use client"
import { CSSProperties } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toBorderCSS, toTextCSS } from "@/lib/colors"
import { Dropdown } from "../buttons/DropDown"

export type SelectOption<T extends string = string> = {
  value: T
  label: string
  disabled?: boolean
}

export type SelectProps<T extends string = string> = {
  options: SelectOption<T>[]
  value: T | null
  onChange: (value: T) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

// Select se construit sur Dropdown : c'est le bon cas d'usage pour le
// réutiliser, contrairement à Tooltip — un select s'ouvre au clic et
// se ferme au clic extérieur, exactement le comportement par défaut
// de Dropdown. Pas de logique custom à dupliquer ici.
export function Select<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = 'Sélectionner...',
  disabled = false,
  className,
  style,
}: SelectProps<T>) {
  const { theme } = useTheme()
  const selected = options.find((o) => o.value === value)

  return (
    <Dropdown
      direction="down"
      duration={150}
      className={className}
      style={{ width: '100%', ...style }}
      panelClassName=""
      trigger={({ isOpen }) => (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            padding: '9px 14px',
            borderRadius: 8,
            background: toCSS(theme.surface),
            ...toBorderCSS(theme.border),
            borderWidth: 1,
            borderStyle: 'solid',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.5 : 1,
            fontSize: 13,
            ...toTextCSS(selected ? theme.text : theme.textMuted),
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {selected?.label ?? placeholder}
          </span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 14 14"
            fill="none"
            style={{
              flexShrink: 0,
              transition: 'transform 150ms ease',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          >
            <path
              d="M3 5L7 9L11 5"
              stroke={toCSS(theme.textMuted)}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    >
      <div
        style={{
          width: '100%',
          background: toCSS(theme.surface),
          ...toBorderCSS(theme.border),
          borderWidth: 1,
          borderStyle: 'solid',
          borderRadius: 8,
          marginTop: 4,
          boxShadow: '0 4px 16px rgba(0,0,0,.2)',
        }}
      >
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            disabled={opt.disabled}
            onClick={() => !opt.disabled && onChange(opt.value)}
            style={{
              display: 'block',
              width: '100%',
              padding: '8px 14px',
              border: 'none',
              background: opt.value === value ? toCSS(theme.surfaceAlt) : 'transparent',
              ...toTextCSS(theme.text),
              fontSize: 13,
              textAlign: 'left',
              cursor: opt.disabled ? 'not-allowed' : 'pointer',
              opacity: opt.disabled ? 0.4 : 1,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </Dropdown>
  )
}