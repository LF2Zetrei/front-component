// components/ui/NavBar.tsx
"use client"
import { CSSProperties, ReactNode, createContext, useContext } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toBorderCSS, Color } from "@/lib/colors"

export type NavBarDirection = 'horizontal' | 'vertical'

const NavBarDirectionContext = createContext<NavBarDirection>('horizontal')

export type NavBarProps = {
  children?: ReactNode
  direction?: NavBarDirection
  background?: Color
  bordered?: boolean
  padding?: number | string
  gap?: number
  className?: string
  style?: CSSProperties
}

export const NavBar = ({
  children,
  direction = 'horizontal',
  background,
  bordered = true,
  padding,
  gap = 8,
  className,
  style,
}: NavBarProps) => {
  const { theme } = useTheme()
  const isHorizontal = direction === 'horizontal'

  return (
    <NavBarDirectionContext.Provider value={direction}>
      <nav
        className={className}
        style={{
          display: 'flex',
          flexDirection: isHorizontal ? 'row' : 'column',
          alignItems: isHorizontal ? 'center' : 'stretch',
          gap,
          padding: padding ?? (isHorizontal ? '14px 24px' : '20px 14px'),
          background: background ? toCSS(background) : toCSS(theme.surfaceAlt),
          ...(bordered && {
            ...toBorderCSS(theme.border),
            borderWidth: 0,
            [isHorizontal ? 'borderBottomWidth' : 'borderRightWidth']: 1,
            borderStyle: 'solid',
          }),
          ...style,
        }}
      >
        {children}
      </nav>
    </NavBarDirectionContext.Provider>
  )
}

// --- Sous-composants ---------------------------------------------------

export type NavBarBrandProps = {
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

NavBar.Brand = function NavBarBrand({ children, className, style }: NavBarBrandProps) {
  return (
    <div
      className={className}
      style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, ...style }}
    >
      {children}
    </div>
  )
}

export type NavBarGroupProps = {
  children?: ReactNode
  gap?: number
  className?: string
  style?: CSSProperties
}

NavBar.Group = function NavBarGroup({ children, gap = 4, className, style }: NavBarGroupProps) {
  const direction = useContext(NavBarDirectionContext)
  const isHorizontal = direction === 'horizontal'

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: isHorizontal ? 'row' : 'column',
        alignItems: isHorizontal ? 'center' : 'stretch',
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

NavBar.Spacer = function NavBarSpacer() {
  return <div style={{ flex: 1 }} />
}

export type NavBarSeparatorProps = {
  className?: string
}

NavBar.Separator = function NavBarSeparator({ className }: NavBarSeparatorProps) {
  const direction = useContext(NavBarDirectionContext)
  const { theme } = useTheme()
  const isHorizontal = direction === 'horizontal'

  return (
    <div
      className={className}
      style={{
        background: toCSS(theme.border),
        flexShrink: 0,
        ...(isHorizontal ? { width: 1, alignSelf: 'stretch' } : { height: 1, width: '100%' }),
      }}
    />
  )
}