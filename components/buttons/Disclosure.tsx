// components/ui/Disclosure.tsx
"use client"
import { CSSProperties, ReactNode } from "react"
import { Color, toCSS, toTextCSS } from "@/lib/colors"
import { Dropdown, DropdownDirection } from "./DropDown"
import { useTheme } from "@/context/ThemeContext"

export type DisclosureProps = {
  // Le label affiché à côté de la flèche.
  label: ReactNode
  children: ReactNode

  direction?: Extract<DropdownDirection, 'down' | 'up'>
  background?: Color
  duration?: number

  open?: boolean
  onOpenChange?: (open: boolean) => void

  className?: string
  style?: CSSProperties
}

// Disclosure = un Dropdown avec un trigger figé : un label + une flèche
// qui pivote de 180° à l'ouverture. C'est le pattern "accordéon" — clic
// pour révéler, clic à nouveau pour refermer, jamais de survol.
export const Disclosure = ({
  label,
  children,
  direction = 'down',
  background,
  duration = 200,
  open: controlledOpen,
  onOpenChange,
  className,
  style,
}: DisclosureProps) => {
  const { theme } = useTheme()

  return (
    <Dropdown
      direction={direction}
      background={background}
      duration={duration}
      open={controlledOpen}
      onOpenChange={onOpenChange}
      closeOnOutsideClick={false}
      flow
      className={className}
      style={style}
      trigger={({ isOpen }: { isOpen: boolean }) => (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            ...toTextCSS(theme.text),
          }}
        >
          <span>{label}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            style={{
              flexShrink: 0,
              transition: `transform ${duration}ms ease`,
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
      {children}
    </Dropdown>
  )
}