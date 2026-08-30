// components/ui/EmptyState.tsx
"use client"
import { CSSProperties, ReactNode } from "react"
import { useTheme } from "@/context/ThemeContext"
import { toCSS, toTextCSS } from "@/lib/colors"

export type EmptyStateProps = {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  // Action principale (typiquement un <Button variant="primary">) —
  // ReactNode plutôt qu'un { label, onClick } typé : laisse le
  // composant de bouton existant gérer son propre style, pas de
  // logique de bouton dupliquée ici.
  action?: ReactNode
  className?: string
  style?: CSSProperties
}

export const EmptyState = ({ icon, title, description, action, className, style }: EmptyStateProps) => {
  const { theme } = useTheme()

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '48px 24px',
        gap: 6,
        ...style,
      }}
    >
      {icon && <div style={{ marginBottom: 8, ...toTextCSS(theme.components.emptyState.textMuted) }}>{icon}</div>}
      <div style={{ fontSize: 15, fontWeight: 500, ...toTextCSS(theme.components.emptyState.text) }}>{title}</div>
      {description && (
        <div style={{ fontSize: 13, maxWidth: 320, ...toTextCSS(theme.components.emptyState.textMuted) }}>{description}</div>
      )}
      {action && <div style={{ marginTop: 14 }}>{action}</div>}
    </div>
  )
}